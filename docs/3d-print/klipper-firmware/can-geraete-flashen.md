# CAN-Geräte flashen

Diese Anleitung führt durch ein Firmware-Update für ein CAN-Gerät. Katapult muss bereits installiert und der CAN-Bus eingerichtet sein. Zur Erstinstallation von Katapult siehe [Katapult installieren und Geräte flashen](./katapult).

## Firmware über CAN mit Katapult aktualisieren

### Voraussetzungen

- Das Gerät ist korrekt am CAN-Bus angeschlossen und wird mit Strom versorgt.
- Katapult ist bereits installiert und das Gerät kann über CAN erreicht werden.
- Die CAN-Schnittstelle des Hosts ist eingerichtet und aktiv. In den Beispielen heißt sie `can0`.
- CAN-Bitrate, CAN-Pins und MCU-Einstellungen passen zum bestehenden Bus und zum Board.
- Der Katapult-Offset ist bekannt. Die Klipper-Firmware muss genau diesen Offset verwenden.

Die folgenden Schritte aktualisieren Klipper auf einem einzelnen Gerät. Bei mehreren Geräten jedes Gerät einzeln flashen und seine UUID verwenden.

### Klipper anhalten und UUID ermitteln

Klipper anhalten, damit es die MCUs während des Updates nicht verwendet:

```sh
sudo systemctl stop klipper.service
```

Bei mehreren Klipper-Instanzen den Dienst der betroffenen Instanz anhalten. Prüfen, dass das CAN-Interface vorhanden und aktiv ist:

```sh
ip -details link show can0
```

In der Ausgabe sollte `can0` als `UP` erscheinen. Die angezeigte Bitrate muss zur Board-Firmware und zu Katapult passen.

Für ein noch nicht identifiziertes Gerät die UUID abfragen:

```sh
~/klippy-env/bin/python ~/klipper/scripts/canbus_query.py can0
```

Beispielausgabe:

```text
Found canbus_uuid=12345678abcd, Application: Katapult
Total 1 uuids found
```

Die UUID notieren und sicherstellen, dass sie zum gewünschten Board gehört. Wenn mehrere neue Geräte gleichzeitig am Bus hängen, lässt sich ihre UUID nicht zuverlässig anhand der Reihenfolge einem Board zuordnen. Geräte einzeln anschließen oder die bekannte UUID aus der jeweiligen Klipper-Konfiguration verwenden.

`canbus_query.py` findet nur Geräte, die Klipper auf dem Host noch nicht initialisiert hat. Für ein bereits eingerichtetes Gerät daher die UUID aus der bestehenden Klipper-Konfiguration nehmen. Das Skript nicht als Ping und nicht während eines Drucks ausführen. [Klipper beschreibt diese Einschränkung ebenfalls.](https://www.klipper3d.org/CANBUS.html)

Alternativ kann Katapult seine noch nicht zugewiesene UUID melden. Dabei darf nur das gesuchte Gerät am CAN-Bus sein, sonst können gleichzeitige Antworten die Abfrage stören:

```sh
python3 ~/katapult/scripts/flashtool.py -i can0 -q
```

### Klipper-Firmware bauen

Ins Klipper-Verzeichnis wechseln:

```sh
cd ~/klipper
```

Die Firmware passend zum Board konfigurieren:

```sh
make menuconfig
```

MCU, Taktquelle, CAN-Pins und CAN-Bitrate nach den Angaben des Boardherstellers auswählen. Die Bitrate muss zur vorhandenen CAN-Konfiguration und zu Katapult passen. Bei einer USB-CAN-Bridge zusätzlich die Firmware-Einstellungen des Bridge-Boards beachten.

Unter **Bootloader offset** genau den **Application start offset** auswählen, der bei Katapult eingestellt wurde. Nicht einfach den kleinsten verfügbaren Wert nehmen. Ein falscher Offset kann Katapult überschreiben oder verhindern, dass Klipper startet. Wenn der Wert unbekannt ist, vor dem Flashen die Board- oder Katapult-Konfiguration prüfen.

Konfiguration mit `Q` verlassen und speichern. Danach die Firmware bauen:

```sh
make
```

Die Datei liegt anschließend unter `~/klipper/out/klipper.bin`.

### Ein Gerät flashen

UUID und CAN-Interface einsetzen:

```sh
python3 ~/katapult/scripts/flashtool.py \
  -i can0 \
  -f ~/klipper/out/klipper.bin \
  -u DEINE_CAN_UUID
```

Mehrere Geräte einzeln anhand ihrer jeweiligen UUID flashen. So lässt sich jedes Ergebnis zuordnen und ein Fehler betrifft nicht mehrere Updates gleichzeitig.

Bei Erfolg meldet das Flash-Tool `CAN Flash Success`. Wenn das Gerät noch mit Klipper läuft und nicht selbst in Katapult wechselt, zuerst den Bootloader anfordern und danach den Flash-Befehl erneut starten:

```sh
python3 ~/katapult/scripts/flashtool.py -i can0 -u DEINE_CAN_UUID -r
```

Danach erneut flashen:

```sh
python3 ~/katapult/scripts/flashtool.py -i can0 -f ~/klipper/out/klipper.bin -u DEINE_CAN_UUID
```

### Flash-Ergebnis prüfen

Solange der Klipper-Dienst auf dem Host noch gestoppt ist, die UUID-Abfrage wiederholen:

```sh
~/klippy-env/bin/python ~/klipper/scripts/canbus_query.py can0
```

Das Gerät sollte nun als `Application: Klipper` erscheinen. Das bestätigt, dass die Firmware läuft. Erst danach Klipper auf dem Host starten:

```sh
sudo systemctl start klipper.service
```

Wenn der Dienst läuft, ist es normal, dass das Gerät nicht mehr in `canbus_query.py` auftaucht: Klipper hat es dann bereits initialisiert. Die Verbindung anschließend in der Klipper-Oberfläche oder im Log prüfen.

## Wenn das Gerät nicht gefunden wird

- **`can0` fehlt oder ist DOWN:** CAN-Adapter, Interface-Konfiguration und Stromversorgung prüfen. `ip -details link show can0` zeigt Status und Bitrate.
- **`Total 0 uuids found`:** Prüfen, ob der Klipper-Dienst gestoppt ist, das richtige Interface abgefragt wird und das Board mit Strom versorgt wird. Das Board einmal resetten und erneut abfragen.
- **UUID wird gefunden, aber Flashen schlägt fehl:** UUID, Interface und Firmwaredatei prüfen. Sicherstellen, dass das Gerät in Katapult ist und Klipper mit dem richtigen MCU-Modell, CAN-Pins, Bitrate und Bootloader-Offset gebaut wurde.
- **UUID ist bekannt, taucht aber im Scan nicht auf:** Das ist bei einem bereits von Klipper initialisierten Gerät normal. UUID aus der vorhandenen `[mcu]`-Konfiguration verwenden.

## Direkt über USB-DFU flashen

USB-DFU schreibt die Firmware direkt in den MCU. Damit wird ein vorhandenes Katapult üblicherweise ersetzt. Für ein späteres Update über CAN stattdessen den Katapult-Ablauf oben verwenden.

1. Drucker ausschalten und die Stromversorgung des Toolboards trennen.
2. Board-spezifische USB-Stromjumper und BOOT/RESET-Tasten nach Herstelleranleitung verwenden. Vor dem Flashen prüfen, dass nur die Ziel-MCU im DFU-Modus erreichbar ist.
3. Die Firmware mit den passenden Board-Einstellungen bauen. Für direktes DFU den Bootloader-Offset üblicherweise auf `No bootloader` setzen, sofern die Anleitung des Boardherstellers keinen abweichenden Wert verlangt.
4. Das Gerät im DFU-Modus erkennen und flashen. Bei Boards, deren Hersteller Klippers DFU-Ziel `0483:df11` angibt, lautet der Befehl:

   ```sh
   cd ~/klipper
   make flash FLASH_DEVICE=0483:df11
   ```

5. USB abziehen, Stromjumper gemäß Anleitung entfernen und Verdrahtung kontrollieren, bevor die normale Versorgung wieder angeschlossen wird.

Die Tastenfolge, Stromjumper und DFU-Adresse sind boardabhängig. Die Anleitung des konkreten Boards hat Vorrang. Beim BIGTREETECH EBB CAN V1.1 kann der STM32-Systembootloader den Heizpin `PA2` aktivieren. Vor USB-DFU deshalb VIN am Toolboard trennen und sicherstellen, dass die Heizpatrone keine Versorgung erhalten kann. [BIGTREETECH EBB-Hinweis](https://github.com/bigtreetech/EBB/blob/master/README.md#firmware-update)

## Quellen

- [Dr. Klipper: Katapult-Bootloader und CAN-Flash-Ablauf](https://drklipper.de/doku.php?id=klipper_faq:can:66_-_katapult-bootloader)
- [Dr. Klipper: CAN-Bus-Infosammlung](https://drklipper.de/doku.php?id=klipper_faq:can:can_board)
- [Klipper: CANBUS-Dokumentation](https://www.klipper3d.org/CANBUS.html)
