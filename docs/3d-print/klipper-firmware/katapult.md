---
title: Katapult
---

# Katapult installieren und Geräte flashen

Katapult (früher CanBoot) ist ein Bootloader für Klipper-Mikrocontroller. Nach der einmaligen Installation kann Klipper auf unterstützten Geräten über CAN, USB oder UART aktualisiert werden. Katapult ist nicht Klipper selbst.

Diese Anleitung beschreibt den allgemeinen Ablauf. MCU-Modell, Taktquelle, Pins, CAN-Bitrate, Bootloader-Offset und Flash-Methode hängen vom konkreten Board ab. Übernimm diese Werte aus der Anleitung des Boardherstellers. Die Installation von Katapult ersetzt üblicherweise den vorhandenen Hersteller-Bootloader; prüfe vorab, wie du das Board im Fehlerfall wiederherstellen kannst.

## Vor dem Start

Notiere für das Zielboard:

- MCU-Typ und Board-Revision
- Taktquelle
- gewünschte Verbindung für Katapult: CAN, USB oder UART
- passende Pins und bei CAN die Bus-Bitrate
- Katapult-Start bzw. Application-Offset für die spätere Klipper-Firmware
- Methode für das erste Flashen: USB-DFU, SD-Karte, Programmieradapter oder bei RP2040/RP2350 USB-Massenspeicher

Schalte den Drucker aus, bevor du Jumper oder Verkabelung änderst. Verwende ausschließlich die für das Board dokumentierte Boot-Tastenfolge und Stromversorgung.

## Katapult herunterladen und konfigurieren

Auf dem Klipper-Host Katapult beziehen und in das Verzeichnis wechseln:

```sh
cd ~
git clone https://github.com/Arksine/katapult
cd ~/katapult
```

Wenn das Verzeichnis bereits vorhanden ist, erneut klonen überspringen und direkt hineinwechseln.

Die Konfiguration öffnen:

```sh
make menuconfig
```

Stelle die Optionen passend zum Board ein:

1. **Microcontroller Architecture** und **Processor model** entsprechend der MCU wählen.
2. **Clock Reference** passend zum Quarz bzw. zur Taktquelle des Boards wählen.
3. Unter **Communication interface** die gewünschte Verbindung auswählen. Für ein direkt am CAN-Bus angeschlossenes Toolboard CAN mit den richtigen Pins und der Bus-Bitrate wählen. Bei einer USB-CAN-Bridge richtet sich die Wahl nach der Herstelleranleitung des Bridge-Boards; Bridge-Geräte verwenden häufig USB für Katapult.
4. Falls benötigt, Bootloader-Einstieg über Doppelklick auf Reset oder einen GPIO konfigurieren. Nur Pins verwenden, deren Funktion für die konkrete Board-Revision bekannt ist.
5. Den **Application start offset** nach Board-Dokumentation setzen. Dieser Wert muss später mit dem **Bootloader offset** in Klippers `make menuconfig` übereinstimmen.

Konfiguration mit `Q` verlassen und speichern. Katapult bauen:

```sh
make
```

Die erzeugte Datei liegt im Verzeichnis `out/`. Dateiname und Flash-Weg hängen von der MCU und dem gewählten Verfahren ab; verwende die passende Ausgabe und Methode aus der Board-Dokumentation.

## Katapult zum ersten Mal auf das Board flashen

Katapult wird bei der Erstinstallation über einen bereits verfügbaren Boot-Weg auf das Board geschrieben. Das spätere Klipper-Update über CAN funktioniert erst, nachdem Katapult auf dem Board läuft.

### STM32 über USB-DFU

1. Board nach Herstelleranleitung in den DFU-Modus versetzen und per USB verbinden.
2. Prüfen, dass der DFU-Modus erkannt wird:

   ```sh
   lsusb
   ```

3. Mit dem für Board und DFU-Gerät passenden Ziel flashen. Für viele STM32-Systembootloader ist `0483:df11` die USB-ID; nutze sie nur, wenn sie für dein Board angezeigt wird:

   ```sh
   cd ~/katapult
   make flash FLASH_DEVICE=0483:df11
   ```

   Manche Boards benötigen stattdessen eine andere DFU-Adresse, einen anderen Flash-Befehl oder einen Programmer. Maßgeblich ist die Board-Anleitung.

### SD-Karte oder Programmieradapter

Wenn das Board kein nutzbares DFU unterstützt, kann der vorhandene Bootloader oder ein Programmieradapter erforderlich sein. Bei SD-Flash die von Katapult erzeugte Binärdatei genau nach Herstelleranleitung auf die Karte kopieren. Bei ST-Link oder einem anderen Programmer Anschluss, Flash-Adresse und Befehle aus der Anleitung für die konkrete MCU übernehmen. Eine falsche Flash-Adresse kann das Board unstartbar machen.

### RP2040 oder RP2350 über USB-Massenspeicher

Board mit gedrückter BOOT-Taste per USB verbinden, bis der Boot-Massenspeicher erscheint. Die von Katapult erzeugte `katapult.uf2` aus `~/katapult/out/` auf das Laufwerk kopieren. Katapult überschreibt dabei die laufende Anwendung; Klipper wird anschließend erneut aufgespielt.

Nach dem ersten Flashen das Board einmal nach Herstellerangabe resetten bzw. kurz stromlos machen. Verwende keine weiteren Flash-Schritte, solange nicht klar ist, dass das Board mit Katapult gestartet ist.

## Prüfen, ob Katapult läuft

Bei einem CAN-Gerät muss das CAN-Interface auf dem Host bereits eingerichtet und aktiv sein. Die UUID eines noch nicht von Klipper initialisierten Geräts abfragen:

```sh
~/klippy-env/bin/python ~/klipper/scripts/canbus_query.py can0
```

Eine Ausgabe mit `Application: Katapult` zeigt, dass der Bootloader über CAN antwortet. UUID notieren:

```text
Found canbus_uuid=12345678abcd, Application: Katapult
```

`canbus_query.py` listet nur noch nicht initialisierte Nodes. Bereits von Klipper verwendete Geräte erscheinen nicht. Die Abfrage nicht wiederholt als Ping ausführen. Für `flashtool.py -q` darf nur ein Katapult-Node am CAN-Netz sein, da gleichzeitige Antworten Übertragungsfehler verursachen können. Wenn kein Gerät erscheint, zuerst Stromversorgung, CANH/CANL, Abschlusswiderstände, Bitrate und Interface prüfen; danach das Board einmal resetten.

## Klipper über Katapult flashen

### Klipper-Firmware bauen

Klipper anhalten und die Firmware passend zum Board bauen:

```sh
sudo systemctl stop klipper.service
cd ~/klipper
make menuconfig
```

In Klippers Konfiguration MCU, Takt und Kommunikationsschnittstelle passend zum Board einstellen. Bei CAN die korrekten CAN-Pins und dieselbe Bitrate wie im Bus und in Katapult wählen. **Bootloader offset** muss genau dem in Katapult eingestellten **Application start offset** entsprechen. Danach speichern und bauen:

```sh
make
```

Die Firmware wird unter `~/klipper/out/klipper.bin` erzeugt.

### Über CAN flashen

Für ein Gerät dessen UUID verwenden:

```sh
python3 ~/katapult/scripts/flashtool.py \
  -i can0 \
  -f ~/klipper/out/klipper.bin \
  -u DEINE_CAN_UUID
```

Falls das Gerät noch mit Klipper läuft und nicht automatisch in Katapult wechselt, den Bootloader zuerst anfordern und danach den Flash-Befehl erneut ausführen:

```sh
python3 ~/katapult/scripts/flashtool.py -i can0 -u DEINE_CAN_UUID -r
python3 ~/katapult/scripts/flashtool.py -i can0 -f ~/klipper/out/klipper.bin -u DEINE_CAN_UUID
```

Jedes Board einzeln mit seiner UUID aktualisieren. Danach Klipper wieder starten:

```sh
sudo systemctl start klipper.service
```

Bei mehreren Klipper-Instanzen den jeweiligen Dienst verwenden. Wenn das Board per USB oder UART mit Katapult verbunden ist, unterstützt `flashtool.py` auch diese Wege; Gerätenamen und bei UART die Baudrate müssen zum Board passen. Hinweise und Optionen zeigt:

```sh
python3 ~/katapult/scripts/flashtool.py --help
```

Weitere Einzelheiten zum CAN-Update stehen unter [CAN-Geräte flashen](./can-geraete-flashen).

## Fehlerbehebung

- **Keine UUID gefunden:** CAN-Interface und Bitrate prüfen, Boardversorgung und Verkabelung kontrollieren und das Board resetten. Die Abfrage findet keine Nodes, die bereits von Klipper initialisiert wurden.
- **Flash-Tool findet das Gerät nicht:** Sicherstellen, dass Klipper angehalten ist, die UUID stimmt und das Gerät tatsächlich in Katapult ist. Bei einem USB-CAN-Bridge-Gerät muss die Bridge selbst gegebenenfalls per USB geflasht werden.
- **Klipper startet nach dem Flashen nicht:** MCU- und Schnittstelleneinstellungen, CAN-Pins/Bitrate sowie den exakt übereinstimmenden Katapult- und Klipper-Offset prüfen.
- **Katapult wurde falsch installiert:** Wiederherstellung über den Boot-Modus oder Programmer des Boardherstellers durchführen. Deshalb vorab prüfen, ob DFU, SD oder ein Programmer als Rückfallweg verfügbar ist.

## Quellen

- [Katapult: offizielles Repository und Bedienungsanleitung](https://github.com/Arksine/katapult)
- [Klipper: CANBUS-Dokumentation](https://www.klipper3d.org/CANBUS.html)
- [Dr. Klipper: Katapult-Bootloader](https://drklipper.de/doku.php?id=klipper_faq:can:66_-_katapult-bootloader)
