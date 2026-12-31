---
title: BIGTREETECH EBB CAN V1.1 und V1.2
manufacturer: BIGTREETECH
model: EBB36 CAN / EBB42 CAN
hardwareRevision: V1.1 und V1.2
microcontroller: STM32G0B1CBT6
lastReviewed: 2026-12-31
verificationStatus: Mit Herstellerunterlagen und Klipper-Beispielen abgeglichen, ohne Hardwaretest
---

# BIGTREETECH EBB CAN V1.1 und V1.2

## Übersicht

EBB36 CAN und EBB42 CAN sind Toolhead-Boards für Klipper. Sie bündeln Extrudermotor, Hotend, Lüfter und Sensoren am Druckkopf. Die beiden Bauformen haben für V1.1 und V1.2 dieselben Klipper-Pinzuordnungen, aber unterschiedliche Platinenlayouts. Bei V1.2 wechselte der Hotend-Heizpin von `PA2` auf `PB13`. Vor dem Flashen und Verdrahten die aufgedruckte Revision prüfen. V1.0 und GEN2 haben andere Pinbelegungen. [BIGTREETECH-Repository](https://github.com/bigtreetech/EBB/blob/master/README.md#ebb36--42-can-v11-and-v12)

## Technische Daten

| Merkmal | Herstellerangabe |
| --- | --- |
| Mikrocontroller | STM32G0B1CBT6, ARM Cortex-M0+, 64 MHz |
| Externer Quarz | 8 MHz |
| Versorgung | 12–24 V DC, 6 A |
| Logikspannung | 3,3 V |
| Extrudertreiber | TMC2209, UART-Adresse 0, Messwiderstand 0,11 Ω |
| Beschleunigungssensor | ADXL345 |
| Hotend-Ausgang | E0, maximal 5 A |
| Lüfter | Zwei gesteuerte Ausgänge, laut Hersteller 1 A, kurzzeitig 1,5 A |
| Temperaturmessung | TH0 für 100-kΩ-NTC oder PT1000. Optionaler MAX31865 für PT100/PT1000 mit zwei oder vier Leitern |
| Kommunikation | USB-C oder CAN |

Die Leistungsgrenzen stammen aus der Hardwaretabelle des Herstellers, auf die die Angaben zu V1.1 und V1.2 verweisen. [BIGTREETECH-README](https://github.com/bigtreetech/EBB/blob/master/README.md)

## Pinout

Die Tabelle nennt MCU-Signale für Klipper. Steckerposition, Pinreihenfolge und Versorgungspins stehen in den Herstellerzeichnungen für [EBB36 CAN](https://neo.bttwiki.com/en/docs/board-docs/ebb-series/ebb-36/ebb-36-hardware/#pinout) und [EBB42 CAN](https://neo.bttwiki.com/en/docs/board-docs/ebb-series/ebb-42/ebb-42-hardware/#pinout). Dort jeweils **V1.1 / V1.2** auswählen.

| Funktion | V1.1 | V1.2 |
| --- | --- | --- |
| Hotend-Heizung | `PA2` | `PB13` |
| TH0 | `PA3` | `PA3` |
| Extruder STEP / DIR / ENABLE | `PD0 / PD1 / PD2` | `PD0 / PD1 / PD2` |
| TMC2209 UART | `PA15` | `PA15` |
| FAN0 / FAN1 | `PA0 / PA1` | `PA0 / PA1` |
| ADXL345 | CS `PB12`, Bus `spi2_PB2_PB11_PB10` | identisch |
| MAX31865 (optional) | CS `PA4`, Bus `spi1` | identisch |
| BLTouch Signal / Steuerung | `PB8 / PB9` | `PB8 / PB9` |
| Filamentschalter / Bewegungssensor (Beispiel mit zwei Signalen) | `PB4 / PB3` | `PB4 / PB3` |
| NeoPixel-Datensignal | `PD3` | `PD3` |
| CAN RX / TX | `PB0 / PB1` | `PB0 / PB1` |
| USB D− / D+ | `PA11 / PA12` | `PA11 / PA12` |

Die MCU-Signale sind mit den Herstellerkonfigurationen für [V1.1](https://github.com/bigtreetech/EBB/blob/master/EBB%20CAN%20V1.1%20and%20V1.2%20%28STM32G0B1%29/sample-bigtreetech-ebb-canbus-v1.1.cfg) und [V1.2](https://github.com/bigtreetech/EBB/blob/master/EBB%20CAN%20V1.1%20and%20V1.2%20%28STM32G0B1%29/sample-bigtreetech-ebb-canbus-v1.2.cfg) abgeglichen.

## Anschlüsse und Jumper

- Vor dem Umstecken VIN und USB trennen und die Polarität anhand des zum Board passenden Pinouts prüfen. Die Lüfter werden aus VIN gespeist und müssen für diese Spannung ausgelegt sein.
- `VUSB` nur setzen, wenn USB den Mikrocontroller allein versorgen soll. Vor dem Wiederanschließen von VIN USB abziehen und den Jumper entfernen. USB versorgt weder Heizpatrone noch Motor.
- `120R` nur setzen, wenn das Board eines der beiden physischen Busenden bildet.
- TH0 verwendet für einen 100-kΩ-NTC bei offenem `2.2K`-Jumper einen 4,7-kΩ-Pull-up. Für PT1000 wird bei Platinen mit entsprechendem Jumper auf 2,2 kΩ umgestellt. Der in Klipper konfigurierte Pull-up muss zur Einstellung passen.
- Beim optionalen MAX31865 richtet sich die DIP-Stellung nach Sensortyp und Leiterzahl. Die Schaltertabelle steht in der [Hardwareanleitung von BIGTREETECH](https://neo.bttwiki.com/en/docs/board-docs/ebb-series/ebb-36/ebb-36-hardware/#max31865).

## Kommunikationsschnittstellen

| Betriebsart | Einstellung in Klipper | Identifikation am Host |
| --- | --- | --- |
| CAN | `CAN bus (on PB0/PB1)` | CAN-UUID, z. B. über `can0` |
| USB | `USB (on PA11/PA12)` | Gerätepfad unter `/dev/serial/by-id/` |

USB-DFU dient zum Schreiben der Firmware. Die Firmware kann anschließend trotzdem über CAN mit Klipper kommunizieren. [BIGTREETECH-Firmwareanleitung](https://neo.bttwiki.com/en/docs/board-docs/ebb-series/ebb-firmware-g0b1/)

## CAN-Bus und CAN-Bridge

In diesem Aufbau ist das EBB der CAN-Knoten am Druckkopf. Der Host erreicht es über einen USB-CAN-Adapter wie den U2C oder ein separates Mainboard im Klipper-Bridge-Modus. CAN-H und CAN-L als verdrilltes Paar führen und an beiden Busenden je 120 Ω vorsehen. Alle Teilnehmer müssen dieselbe Bitrate verwenden. BIGTREETECH verwendet in seinem Beispiel 1 Mbit/s. [CAN-Aufbau und Fehlersuche bei BIGTREETECH](https://neo.bttwiki.com/en/docs/board-docs/ebb-series/ebb-can/)

```mermaid
flowchart LR
    HOST["Klipper-Host"] <-->|USB| BRIDGE["CAN-Adapter oder Mainboard im Bridge-Modus"]
    BRIDGE <-->|CAN-H und CAN-L| EBB["EBB36 / EBB42 am Toolhead"]
```

## Klipper-Firmware

Im Klipper-Verzeichnis `make menuconfig` öffnen und die erweiterten Optionen aktivieren.

| Einstellung | Wert |
| --- | --- |
| Architektur | `STMicroelectronics STM32` |
| Prozessormodell | `STM32G0B1` |
| Taktreferenz | `8 MHz crystal` |
| Kommunikation | CAN oder USB gemäß Tabelle oben |
| CAN-Bitrate | Passend zum bestehenden Bus, z. B. `1000000` |
| Bootloader-Offset | `No bootloader` bei direkter Installation oder der Offset des installierten Katapult, z. B. `8KiB bootloader` |

Konfiguration speichern und mit `make` bauen. Die Datei liegt anschließend unter `out/klipper.bin`. [Herstelleranleitung für STM32G0B1](https://neo.bttwiki.com/en/docs/board-docs/ebb-series/ebb-firmware-g0b1/)

## Katapult-Bootloader

Katapult (früher CanBoot) ermöglicht Klipper-Updates über CAN nach der Erstinstallation. Für das EBB den STM32G0B1, den 8-MHz-Quarz und CAN auf `PB0/PB1` mit der Bitrate des vorhandenen Busses wählen. Den in Katapult verwendeten Anwendungs-Offset beim Klipper-Build übernehmen. Bei einer Erstinstallation die Katapult-Binärdatei nach Anleitung des Bootloader-Projekts schreiben. Ein Update bei bereits installiertem Katapult erfolgt über das Flash-Tool. [Katapult-Dokumentation](https://github.com/Arksine/katapult#building)

## Flash-Anleitungen

::: danger V1.1 kann im USB-DFU-Modus das Hotend einschalten
Der STM32-Systembootloader setzt `PA2` auf High. Bei EBB36 und EBB42 V1.1 steuert dieser Pin den Hotend-MOSFET. Vor USB-DFU den Drucker ausschalten, VIN am Toolhead trennen und sicherstellen, dass die Heizpatrone keine Versorgung erhalten kann. Nur den Mikrocontroller über USB versorgen. [Warnhinweis von BIGTREETECH](https://github.com/bigtreetech/EBB/blob/master/README.md#firmware-update)
:::

### Klipper direkt per USB-DFU installieren

1. Klipper mit `No bootloader` bauen. Wenn ein vorhandenes Katapult erhalten bleiben soll, stattdessen den CAN-Updatepfad verwenden.
2. Bei getrenntem VIN den USB-Versorgungsjumper setzen und ein USB-Datenkabel anschließen.
3. BOOT gedrückt halten, RESET kurz drücken und loslassen, anschließend BOOT loslassen.
4. Mit `lsusb` prüfen, dass nur das Zielgerät als `0483:df11` angezeigt wird. Dann im Klipper-Verzeichnis flashen.

```sh
make flash FLASH_DEVICE=0483:df11
```

5. USB abziehen, Versorgungsjumper entfernen und die Verdrahtung kontrollieren, bevor VIN wieder angeschlossen wird.

[BIGTREETECH-Firmwareanleitung](https://neo.bttwiki.com/en/docs/board-docs/ebb-series/ebb-firmware-g0b1/#flash-firmware)

### Klipper über CAN aktualisieren

Voraussetzungen sind ein bereits installiertes Katapult, ein aktiver CAN-Bus und eine Klipper-Binärdatei mit passendem Anwendungs-Offset. Den Klipper-Dienst für das Update stoppen. Im Beispiel `DEINE_CAN_UUID` und bei Bedarf den Namen `can0` ersetzen.

```sh
python3 ~/katapult/scripts/flashtool.py -i can0 -u DEINE_CAN_UUID -f ~/klipper/out/klipper.bin
```

Nach erfolgreichem Flash den Klipper-Dienst starten und die Verbindung zur MCU prüfen. Wenn der Knoten nicht in den Bootloader wechselt, beschreibt die [Katapult-Anleitung](https://github.com/Arksine/katapult#uploading-klipper) den separaten Aufruf mit `-r`.

## Beispielkonfigurationen

Den passenden [Herstellerentwurf](#downloads-und-quellen) als Grundlage verwenden und Sensortyp, Motorstrom und Temperaturgrenzen an die tatsächlich verbauten Komponenten anpassen.

### MCU über CAN

```ini
[mcu EBBCan]
canbus_uuid: DEINE_CAN_UUID
canbus_interface: can0
```

Für USB im selben Abschnitt `serial: /dev/serial/by-id/DEIN_GERAET` anstelle der beiden CAN-Zeilen setzen.

### Heizpin im vorhandenen Extruderabschnitt

| Revision | Eintrag unter `[extruder]` |
| --- | --- |
| V1.1 | `heater_pin: EBBCan:PA2` |
| V1.2 | `heater_pin: EBBCan:PB13` |

Bei einem am TH0 angeschlossenen Sensor lautet der Pin in beiden Fällen `sensor_pin: EBBCan:PA3`. Ein über MAX31865 angeschlossener Sensor verwendet dessen eigene Konfiguration.

## Bekannte Probleme

| Symptom | Prüfung |
| --- | --- |
| Heizung reagiert nach einem Boardwechsel nicht wie erwartet | Platinenrevision und `heater_pin` abgleichen. Bei falschem Heizverhalten sofort abschalten. |
| USB-DFU wird nicht erkannt | Datenkabel, USB-Versorgungsjumper und BOOT/RESET-Reihenfolge prüfen. VIN dabei getrennt lassen. |
| CAN-Knoten fehlt | Versorgung am Toolhead, CAN-H/CAN-L, Terminierung, CAN-Interface und gleiche Bitrate prüfen. Klippers UUID-Abfrage zeigt nur noch nicht zugewiesene Knoten. |
| Katapult ist erreichbar, Klipper startet nach dem Flashen aber nicht | Anwendungs-Offset, Firmware-Schnittstelle und Quarz-Einstellung des Builds kontrollieren. |
| Filamentsensor meldet keinen Wechsel | Signalpin mit der tatsächlichen Verdrahtung abgleichen. Die Herstellerzeichnung für einen einzelnen Schalter verwendet `PB3`, die Beispielkonfiguration mit zwei Signalen verwendet `PB4` für den Schalter. |

[BIGTREETECH CAN-Fehlersuche](https://neo.bttwiki.com/en/docs/board-docs/ebb-series/ebb-can/) · [Klipper CAN-Bus](https://www.klipper3d.org/CANBUS.html)

## Downloads und Quellen

- [BIGTREETECH-Originalordner für EBB36/EBB42 V1.1 und V1.2](https://github.com/bigtreetech/EBB/tree/master/EBB%20CAN%20V1.1%20and%20V1.2%20%28STM32G0B1%29) mit Hardwareunterlagen, Beispielkonfigurationen und vorkompilierten Firmwaredateien.
- [Klipper-Beispielkonfiguration V1.1](https://github.com/Klipper3d/klipper/blob/master/config/sample-bigtreetech-ebb-canbus-v1.1.cfg) und [Klipper-Beispielkonfiguration V1.2](https://github.com/Klipper3d/klipper/blob/master/config/sample-bigtreetech-ebb-canbus-v1.2.cfg).
- [EBB36 Pinout und Abmessungen](https://neo.bttwiki.com/en/docs/board-docs/ebb-series/ebb-36/ebb-36-hardware/) und [EBB42 Pinout und Abmessungen](https://neo.bttwiki.com/en/docs/board-docs/ebb-series/ebb-42/ebb-42-hardware/).
- [BIGTREETECH-Firmwareanleitung für STM32G0B1](https://neo.bttwiki.com/en/docs/board-docs/ebb-series/ebb-firmware-g0b1/) und [Katapult-Projekt](https://github.com/Arksine/katapult).
