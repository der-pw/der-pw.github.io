---
title: FYSETC Cheetah V3.0
manufacturer: FYSETC
model: Cheetah V3.0
hardwareRevision: V3.0
microcontroller: STM32F446RCT6
lastReviewed: 2026-12-31
verificationStatus: Anhand der Herstellerunterlagen verifiziert
---

# FYSETC Cheetah V3.0

## Übersicht

Das FYSETC Cheetah V3.0 ist ein kompaktes 32-Bit-Controller-Board
für 3D-Drucker. Es verfügt über einen STM32F446-Mikrocontroller,
vier integrierte TMC2209-Schrittmotortreiber und einen
integrierten CAN-Bus-Transceiver.

Das Board eignet sich sowohl für Marlin als auch für Klipper
und Kalico. Durch den integrierten CAN-Transceiver kann es
zusätzlich als USB-to-CAN-Bridge eingesetzt werden.

### Besonderheiten

- STM32F446 mit 180 MHz
- Vier integrierte TMC2209
- Sensorless Homing für X, Y und Z
- Integrierter CAN-Bus-Transceiver
- USB-to-CAN-Bridge-Unterstützung
- Drei PWM-Lüfterausgänge mit wählbarer Spannung
- BLTouch-Anschluss
- Spannungsversorgung für Raspberry Pi oder andere SBCs
- Unterstützung von Katapult
- Vierlagige Leiterplatte
- Beschriftung der MCU-Pins auf der Platinenrückseite

::: warning Hardware-Revision
Die Pinbelegung des Cheetah V3.0 unterscheidet sich grundlegend
von der seiner Vorgängerversionen. Konfigurationen für das
Cheetah V1.x oder V2.0 sind nicht kompatibel.
:::

::: info Verifizierungsstatus
Die Hardwareinformationen wurden anhand des offiziellen
Schaltplans, der Platinenbeschriftung und der
Hersteller-Konfigurationsdateien überprüft.

Die Firmware-Buildoptionen wurden anhand der Quelltexte
von Klipper und Katapult verifiziert. Ein praktischer
Flashtest am physischen Board steht noch aus.
:::

## Technische Daten

| Eigenschaft | Spezifikation |
| --- | --- |
| Hersteller | FYSETC |
| Modell | Cheetah V3.0 |
| MCU | STM32F446RCT6 |
| CPU-Architektur | ARM Cortex-M4F |
| CPU-Takt | 180 MHz |
| Flash-Speicher | 256 KiB |
| SRAM | 128 KiB |
| MCU-Gehäuse | LQFP64 |
| Externer Quarz | 12 MHz |
| Betriebsspannung | 12–24 V DC |
| Logikspannung | 3,3 V |
| Schrittmotortreiber | 4 × TMC2209 |
| Treiberkommunikation | UART |
| Motoranschlüsse | 5 |
| Unabhängige Motorachsen | 4 |
| Sensorless Homing | X, Y, Z |
| CAN-Controller | CAN1 |
| CAN-Transceiver | SN65HVD230DR |
| CAN-Terminierung | 120 Ω, per Jumper |
| CAN-FD | Nein |
| USB-Anschluss | USB-C |
| Speicherkarte | microSD |
| Temperaturanschlüsse | 3 |
| Heizungsausgänge | 2 |
| PWM-Lüfterausgänge | 3 |
| Lüfterspannung | 5 V / 12 V / VIN |
| 5-V-Spannungsversorgung | Max. 4 A laut Hersteller |
| 12-V-Spannungsversorgung | Max. 2 A |
| 3,3-V-Spannungsversorgung | Max. 800 mA |
| Hauptsicherung | 15 A |
| Abmessungen | 101,5 × 72 mm |
| Leiterplatte | 4 Layer |
| Firmware | Marlin, Klipper, Kalico |
| Bootloader | STM32 DFU, optional Katapult |


## Pinout

### Schrittmotoren

| Achse | STEP | DIR | ENABLE | UART | UART-Adresse |
| --- | --- | --- | --- | --- | --- |
| X | `PC0` | `PC1` | `!PC3` | `PB3` | 0 |
| Y | `PC14` | `PC13` | `!PC15` | `PB3` | 1 |
| Z | `PB4` | `PB5` | `!PC2` | `PB3` | 2 |
| E | `PB2` | `PA15` | `!PD2` | `PB3` | 3 |

Die beiden Z-Motoranschlüsse werden von demselben
TMC2209 angesteuert. Eine unabhängige Ansteuerung
beider Z-Motoren ist nicht möglich.

Alle vier TMC2209 verwenden den gemeinsamen UART-Pin `PB3`.
Die Unterscheidung erfolgt anhand der UART-Adressen.

::: warning TMC2209 UART-Adressen
Im offiziellen Marlin-Pinfile von FYSETC sind die
UART-Adressen von Y und Z vertauscht.

Die hier aufgeführten Adressen entsprechen der
Platinenbeschriftung, dem Schaltplan und der
Klipper-Beispielkonfiguration.
:::

### Endstops und Sensorless Homing

| Anschluss | MCU-Pin | DIAG-Jumper |
| --- | --- | --- |
| X-MIN | `PA2` | JP3 |
| Y-MIN | `PA3` | JP4 |
| Z-MIN | `PC4` | JP5 |

Die Endstop-Eingänge verfügen über externe
4,7-kΩ-Pull-up-Widerstände.

Für Sensorless Homing muss der jeweilige DIAG-Jumper
gesetzt werden. Bei Verwendung mechanischer Endschalter
muss der entsprechende DIAG-Jumper entfernt werden.

### Heizungsausgänge

| Anschluss | MCU-Pin | Funktion |
| --- | --- | --- |
| END | `PC7` | Hotend-Heizung |
| BED | `PC8` | Heizbett |

### Temperatursensoren

| Anschluss | MCU-Pin |
| --- | --- |
| T0 | `PC5` |
| T1 | `PB0` |
| T2 | `PB1` |

Alle drei Temperaturanschlüsse verfügen über einen
4,7-kΩ-Pull-up-Widerstand.

Die Zuordnung der Anschlüsse zu Hotend, Heizbett und
Bauraumtemperatur kann in Klipper frei gewählt werden.

### Lüfter

| Anschluss | MCU-Pin | Spannungswahl |
| --- | --- | --- |
| FAN0 | `PA14` | 5 V / 12 V / VIN |
| FAN1 | `PA13` | 5 V / 12 V / VIN |
| FAN2 | `PA8` | 5 V / 12 V / VIN |

Die Lüfterausgänge sind PWM-fähig. Die Versorgungsspannung
wird für jeden Anschluss separat über einen Jumper gewählt.

::: warning Spannungswahl
Die Lüfterspannung muss vor dem Anschluss überprüft werden.

Die mit 24 V beschriftete Jumperposition entspricht
der Hauptversorgungsspannung des Boards (VIN).
:::

::: tip SWD
Die Pins `PA13` und `PA14` werden gleichzeitig für
SWDIO und SWCLK verwendet. Dies ist bei der Verwendung
eines ST-Link-Programmers zu berücksichtigen.
:::

### Probe und Filamentsensor

| Anschluss | MCU-Pin | Versorgung |
| --- | --- | --- |
| PROBE | `PA0` | 5 V / 12 V |
| FIL-DET | `PA1` | 3,3 V |

Die Probe-Versorgungsspannung kann über JP8
zwischen 5 V und 12 V gewählt werden.

### BLTouch

| Pin | Signal | MCU-Pin |
| --- | --- | --- |
| 1 | ZMIN / Sensor | `PC4` |
| 2 | GND | — |
| 3 | PWM / Control | `PA0` |
| 4 | 5 V | — |
| 5 | GND | — |

Der BLTouch-Anschluss verwendet die gleichen
MCU-Pins wie PROBE und Z-MIN.

::: warning Gemeinsam genutzte Pins
PROBE und BLTouch-Control verwenden beide `PA0`.

Z-MIN und der BLTouch-Sensoreingang verwenden beide `PC4`.

Eine unabhängige gleichzeitige Verwendung dieser
Anschlüsse ist daher nicht möglich.
:::

### RGB / Neopixel

| Anschluss | MCU-Pin | Versorgung |
| --- | --- | --- |
| RGB | `PC9` | 5 V |

Der RGB-Anschluss unterstützt adressierbare LEDs
wie WS2812 und kompatible Varianten.

### USB

| Signal | MCU-Pin |
| --- | --- |
| USB D− | `PA11` |
| USB D+ | `PA12` |

Der USB-Anschluss ist direkt mit dem Mikrocontroller
verbunden und benötigt keinen zusätzlichen
USB-to-UART-Wandler.

### CAN-Bus

| Signal | MCU-Pin |
| --- | --- |
| CAN1 RX | `PB8` |
| CAN1 TX | `PB9` |

### USART1

| Signal | MCU-Pin |
| --- | --- |
| USART1 TX | `PA9` |
| USART1 RX | `PA10` |

USART1 steht über den Raspberry-Pi-Anschluss zur Verfügung.

### SWD

| Signal | MCU-Pin |
| --- | --- |
| SWDIO | `PA13` |
| SWCLK | `PA14` |
| RESET | NRST |
| BOOT0 | BOOT0 |
| VCC | 3,3 V |
| GND | — |

### microSD / SPI1

| Signal | MCU-Pin |
| --- | --- |
| CS | `PA4` |
| SCK | `PA5` |
| MISO | `PA6` |
| MOSI | `PA7` |
| Card Detect | `PC12` |

### SPI2

| Signal | MCU-Pin |
| --- | --- |
| NSS | `PB12` |
| SCK | `PB13` |
| MISO | `PB14` |
| MOSI | `PB15` |

SPI2 steht über die Display-Anschlüsse zur Verfügung.

### Display-Anschlüsse

Die folgende Tabelle orientiert sich an der
Beschriftung der tatsächlichen Platine.

| Pin | EXP1 | EXP2 | EXP3 |
| --- | --- | --- | --- |
| 1 | 5 V | 5 V | `PB10` |
| 2 | GND | GND | `PC6` |
| 3 | `PB7` | RESET | `PC10` |
| 4 | `PB6` | `PC12` | `PB14` |
| 5 | `PB14` | `PA7` | `PC11` |
| 6 | `PB13` | `PC11` | `PB13` |
| 7 | `PB12` | `PA4` | `PB12` |
| 8 | `PB15` | `PC10` | `PB15` |
| 9 | `PC6` | `PA5` | GND |
| 10 | `PB10` | `PA6` | 5 V |

::: warning EXP-Anschlussbezeichnungen
Im offiziellen Schaltplan sind die Bezeichnungen
von EXP1 und EXP2 teilweise vertauscht.

Vor dem Anschluss eines Displays sollten deshalb
die Platinenbeschriftung und die tatsächliche
Pinorientierung überprüft werden.
:::

## Anschlüsse und Jumper

### Jumper-Übersicht

| Bezeichnung | Referenz | Funktion |
| --- | --- | --- |
| X-DIAG-EN | JP3 | Sensorless Homing X |
| Y-DIAG-EN | JP4 | Sensorless Homing Y |
| Z-DIAG-EN | JP5 | Sensorless Homing Z |
| DC5V / USB5V | JP6 | Auswahl der Logikspannungsquelle |
| 120R ENABLE | JP7 | CAN-Terminierung |
| PROBE | JP8 | Auswahl der Probe-Spannung |
| FAN0 | — | Auswahl der Lüfterspannung |
| FAN1 | — | Auswahl der Lüfterspannung |
| FAN2 | — | Auswahl der Lüfterspannung |
| BT0 | — | STM32-Bootmodus |

### BOOT0

| Jumperposition | Funktion |
| --- | --- |
| BOOT0 – GND | Normaler Firmwarestart |
| BOOT0 – 3,3 V | STM32-Systembootloader / DFU |

### Logikspannungsversorgung

Der Jumper JP6 bestimmt die Quelle der internen
5-V-Logikspannungsversorgung.

| Position | Funktion |
| --- | --- |
| DC5V | Versorgung über den integrierten DC/DC-Wandler |
| USB5V | Versorgung über USB |

::: warning Hauptversorgung
Eine reine USB-Spannungsversorgung kann für das
Flashen der MCU ausreichend sein.

Die TMC2209 benötigen jedoch die Hauptversorgung
des Boards. Ohne diese ist keine vollständige
Inbetriebnahme unter Klipper möglich.
:::

### CAN-Anschluss P3

| Pin | Signal |
| --- | --- |
| 1 | CAN-H |
| 2 | CAN-L |
| 3 | GND |

Der CAN-Anschluss stellt keine Versorgungsspannung
für externe CAN-Geräte bereit.

Ein Toolhead-Board muss separat mit der dafür
vorgesehenen Betriebsspannung versorgt werden.

## Kommunikationsschnittstellen

Das Cheetah V3.0 unterstützt verschiedene
Kommunikationsschnittstellen für Klipper.

| Schnittstelle | Pins | Verwendung |
| --- | --- | --- |
| USB | `PA11`, `PA12` | Direkte Host-Verbindung |
| UART | `PA10`, `PA9` | Serielle Host-Verbindung |
| CAN1 | `PB8`, `PB9` | Eigenständiger CAN-Knoten |
| USB-to-CAN | USB + CAN1 | Mainboard und CAN-Adapter |
| SWD | `PA13`, `PA14` | Programmierung und Debugging |
| SPI1 | `PA4`–`PA7` | microSD |
| SPI2 | `PB12`–`PB15` | Display und Peripherie |

### Betriebsarten

| Betriebsart | Host-Verbindung | Zusätzlicher CAN-Adapter |
| --- | --- | --- |
| USB | USB | Nicht erforderlich |
| UART | USART1 | Nicht erforderlich |
| CAN | CAN-Bus | Erforderlich |
| USB-to-CAN-Bridge | USB | Nicht erforderlich |

## CAN-Bus und CAN-Bridge

### CAN-Bus-Spezifikationen

| Parameter | Wert |
| --- | --- |
| CAN-Controller | CAN1 |
| CAN RX | `PB8` |
| CAN TX | `PB9` |
| Transceiver | SN65HVD230DR |
| Empfohlene Bitrate | 1.000.000 bit/s |
| CAN-Protokoll | Classical CAN |
| CAN-FD | Nicht unterstützt |
| Terminierung | 120 Ω |
| Terminierungsjumper | JP7 |

### Terminierung

Ein CAN-Bus benötigt an beiden physischen Enden
jeweils einen Abschlusswiderstand von 120 Ω.

Bei einer direkten Verbindung zwischen dem Cheetah
und einem CAN-Toolhead wird die Terminierung auf
beiden Boards aktiviert.

```text
Cheetah V3.0                  CAN-Toolhead

   CAN-H ------------------------ CAN-H
     |                              |
   120 Ω                          120 Ω
     |                              |
   CAN-L ------------------------ CAN-L

   GND   ------------------------ GND
```

Bei korrekter Terminierung beträgt der messbare
Widerstand zwischen CAN-H und CAN-L ungefähr 60 Ω.

Die Messung muss im vollständig spannungslosen
Zustand durchgeführt werden.

| Messwert | Mögliche Bedeutung |
| --- | --- |
| ca. 60 Ω | Zwei Abschlusswiderstände |
| ca. 120 Ω | Ein Abschlusswiderstand |
| ca. 40 Ω | Drei Abschlusswiderstände |
| Nahezu 0 Ω | Kurzschluss |

### USB-to-CAN-Bridge

Im USB-to-CAN-Bridge-Modus übernimmt das Cheetah
gleichzeitig die Funktion des Drucker-Mainboards
und eines USB-CAN-Adapters.

Ein separater Adapter wie der BTT U2C ist
in diesem Fall nicht erforderlich.

```mermaid
flowchart TD
    A["Raspberry Pi / SBC"]
    B["FYSETC Cheetah V3.0"]
    C["CAN-Toolhead"]

    A <-->|USB| B
    B <-->|CAN · 1 Mbit/s| C
```

### Linux-Konfiguration

Bei Verwendung von Debian mit ifupdown wird
folgende Datei angelegt:

```bash
sudo nano /etc/network/interfaces.d/can0
```

```ini
allow-hotplug can0
iface can0 can static
    bitrate 1000000
    up ip link set $IFACE txqueuelen 128
```

Für Systeme mit NetworkManager oder systemd-networkd
muss die Netzwerkkonfiguration entsprechend
angepasst werden.

CAN-Interface überprüfen:

```bash
ip -details -statistics link show can0
```

CAN-UUID neuer Geräte ermitteln:

```bash
~/klippy-env/bin/python \
    ~/klipper/scripts/canbus_query.py can0
```

::: info CAN-Bridge
Im Bridge-Modus wird die tatsächliche CAN-Bitrate
durch die MCU-Firmware vorgegeben.

Die Bitrate in der Linux-Konfiguration sollte
dennoch identisch eingestellt werden.
:::

::: warning Voraussetzungen
Klippers USB-to-CAN-Bridge-Modus setzt einen
funktionsfähigen CAN-Bus mit mindestens einem
weiteren CAN-Knoten voraus.

Für ein einzelnes Controller Board ohne weitere
CAN-Geräte sollte der normale USB-Modus verwendet werden.
:::

## Klipper-Firmware

Klipper und Kalico unterstützen den STM32F446.

### Grundlegende Buildparameter

| Parameter | Wert |
| --- | --- |
| Architecture | STMicroelectronics STM32 |
| Processor Model | STM32F446 |
| Clock Reference | 12 MHz crystal |
| CPU-Takt | 180 MHz |
| GPIO pins at startup | Leer |

Der Bootloader-Offset ist abhängig vom
verwendeten Bootloader.

| Installation | Bootloader-Offset |
| --- | --- |
| Direktes Flashen ohne Katapult | No bootloader |
| Katapult mit 32 KiB Application Offset | 32KiB bootloader |

### Firmware kompilieren

```bash
cd ~/klipper

make clean
make menuconfig
make
```

Die erzeugte Firmware befindet sich unter:

```text
~/klipper/out/klipper.bin
```

### USB-Modus

::: info Bootloader
Das folgende Beispiel entspricht einer Installation
ohne zusätzlichen Bootloader.
:::

```text
[*] Enable extra low-level configuration options

Micro-controller Architecture:
    STMicroelectronics STM32

Processor model:
    STM32F446

Bootloader offset:
    No bootloader

Clock Reference:
    12 MHz crystal

Communication interface:
    USB (on PA11/PA12)

GPIO pins to set at micro-controller startup:
    [leer]
```

### UART-Modus

```text
[*] Enable extra low-level configuration options

Micro-controller Architecture:
    STMicroelectronics STM32

Processor model:
    STM32F446

Bootloader offset:
    No bootloader

Clock Reference:
    12 MHz crystal

Communication interface:
    Serial (on USART1 PA10/PA9)

Baud rate:
    250000

GPIO pins to set at micro-controller startup:
    [leer]
```

### CAN-Modus

Das folgende Beispiel verwendet Katapult mit
einem Bootloader-Offset von 32 KiB.

```text
[*] Enable extra low-level configuration options

Micro-controller Architecture:
    STMicroelectronics STM32

Processor model:
    STM32F446

Bootloader offset:
    32KiB bootloader

Clock Reference:
    12 MHz crystal

Communication interface:
    CAN bus (on PB8/PB9)

CAN bus speed:
    1000000

GPIO pins to set at micro-controller startup:
    [leer]
```

### USB-to-CAN-Bridge-Modus

```text
[*] Enable extra low-level configuration options

Micro-controller Architecture:
    STMicroelectronics STM32

Processor model:
    STM32F446

Bootloader offset:
    32KiB bootloader

Clock Reference:
    12 MHz crystal

Communication interface:
    USB to CAN bus bridge (USB on PA11/PA12)

CAN bus interface:
    CAN bus (on PB8/PB9)

CAN bus speed:
    1000000

GPIO pins to set at micro-controller startup:
    [leer]
```

Der Bridge-Modus kann auch ohne Katapult
verwendet werden. In diesem Fall muss
`No bootloader` gewählt werden.

### Übersicht der Firmware-Parameter

| Parameter | USB | UART | CAN | CAN-Bridge |
| --- | --- | --- | --- | --- |
| MCU | F446 | F446 | F446 | F446 |
| Quarz | 12 MHz | 12 MHz | 12 MHz | 12 MHz |
| USB | PA11/PA12 | — | — | PA11/PA12 |
| UART | — | PA10/PA9 | — | — |
| CAN | — | — | PB8/PB9 | PB8/PB9 |
| CAN-Speed | — | — | 1000000 | 1000000 |

## Katapult-Bootloader

Katapult, ehemals CanBoot, ermöglicht Firmware-Updates
über USB, UART oder CAN, ohne bei jedem Update
den BOOT0-Jumper verändern zu müssen.

### Empfohlene Konfigurationen

| Betriebsart | Katapult | Klipper |
| --- | --- | --- |
| USB | USB | USB |
| UART | UART | UART |
| CAN | CAN | CAN |
| CAN-Bridge | USB | USB-to-CAN-Bridge |

::: tip Katapult für CAN-Bridges
Bei Verwendung des Cheetah als USB-to-CAN-Bridge
wird Katapult über USB empfohlen.

Sobald die Bridge in den Bootloader wechselt,
steht ihr CAN-Interface nicht mehr zur Verfügung.

Ein USB-Katapult ermöglicht in diesem Fall
das Firmware-Update ohne zusätzlichen CAN-Adapter.
:::

### Katapult installieren

```bash
cd ~

git clone https://github.com/Arksine/katapult.git

cd ~/katapult

make menuconfig
```

### Katapult über USB

Empfohlene Konfiguration für einen USB-Controller
oder eine USB-to-CAN-Bridge.

```text
Micro-controller Architecture:
    STMicroelectronics STM32

Processor model:
    STM32F446

Build Katapult deployment application:
    Do not build

Clock Reference:
    12 MHz crystal

Communication interface:
    USB (on PA11/PA12)

Application start offset:
    32KiB offset

Support bootloader entry on rapid double click of reset button:
    Enabled

Enable bootloader entry on button (or gpio) state:
    Disabled

Enable Status LED:
    Disabled
```

### Katapult über CAN

```text
Micro-controller Architecture:
    STMicroelectronics STM32

Processor model:
    STM32F446

Build Katapult deployment application:
    Do not build

Clock Reference:
    12 MHz crystal

Communication interface:
    CAN bus (on PB8/PB9)

CAN bus speed:
    1000000

Application start offset:
    32KiB offset

Support bootloader entry on rapid double click of reset button:
    Enabled

Enable bootloader entry on button (or gpio) state:
    Disabled

Enable Status LED:
    Disabled
```

### Katapult über UART

Bei einer direkten USART1-Verbindung kann
alternativ folgende Kommunikation gewählt werden:

```text
Communication interface:
    Serial (on USART1 PA10/PA9)

Baud rate:
    250000
```

Die übrigen Einstellungen entsprechen
der USB-Konfiguration.

### Katapult kompilieren

```bash
cd ~/katapult

make clean
make
```

Die erzeugte Firmware befindet sich unter:

```text
~/katapult/out/katapult.bin
```

### Flash-Speicheraufteilung

Der STM32F446RCT6 besitzt 256 KiB internen
Flash-Speicher.

Bei Verwendung eines 32-KiB-Katapult-Bootloaders
ergibt sich folgende Speicheraufteilung:

| Bereich | Startadresse | Endadresse | Größe |
| --- | --- | --- | --- |
| Katapult | `0x08000000` | `0x08007FFF` | 32 KiB |
| Klipper | `0x08008000` | `0x0803FFFF` | 224 KiB |

```text
0x08000000
+------------------------+
|                        |
| Katapult               |
| 32 KiB                 |
|                        |
+------------------------+ 0x08008000
|                        |
|                        |
| Klipper                |
| 224 KiB                |
|                        |
|                        |
+------------------------+ 0x08040000
```

::: danger Bootloader-Offset
Der Application Start Offset von Katapult und
der Bootloader Offset von Klipper müssen
übereinstimmen.

Bei Verwendung von Katapult mit 32 KiB Offset
muss Klipper mit `32KiB bootloader` kompiliert werden.

Der 32-KiB-Offset ist eine empfohlene Konfiguration
für eine Katapult-Neuinstallation und keine Vorgabe
des originalen FYSETC-Bootloaders.
:::

## Flash-Anleitungen

### Benötigte Software

Auf Debian-basierten Systemen können die
benötigten Werkzeuge wie folgt installiert werden:

```bash
sudo apt update

sudo apt install \
    dfu-util \
    python3-serial
```

Für die Kompilierung werden zusätzlich die
üblichen Klipper-Build-Abhängigkeiten benötigt.

### STM32 DFU-Modus aktivieren

Der STM32-Systembootloader ist unabhängig
von der installierten Firmware und Katapult verfügbar.

1. Board ausschalten.
2. BOOT0 mit 3,3 V verbinden.
3. Board per USB anschließen.
4. Board einschalten oder resetten.
5. USB-Geräte überprüfen.

```bash
lsusb
```

Erwartete USB-Geräte-ID:

```text
0483:df11
```

Alternativ:

```bash
dfu-util -l
```

### Klipper direkt über DFU flashen

Klipper muss für diese Installationsmethode
mit `No bootloader` kompiliert werden.

```bash
sudo systemctl stop klipper

cd ~/klipper

make clean
make menuconfig
make

make flash FLASH_DEVICE=0483:df11
```

Anschließend:

1. Board ausschalten.
2. BOOT0 mit GND verbinden.
3. Board einschalten.
4. Verbindung überprüfen.

```bash
ls /dev/serial/by-id/
```

Diese Abfrage gilt für Klipper im USB-Modus.

### Katapult erstmalig über DFU flashen

Vor der Erstinstallation empfiehlt sich
eine Sicherung der vorhandenen Firmware.

Katapult empfiehlt außerdem, vorhandene
Firmwarebereiche bei einer Neuinstallation
vollständig zu löschen.

::: warning Firmware-Backup
Beim Überschreiben des Flash-Speichers können
die vorhandene Firmware und ein eventuell
installierter Hersteller-Bootloader verloren gehen.
:::

Katapult wird an die Basisadresse
`0x08000000` geschrieben.

```bash
sudo systemctl stop klipper

sudo dfu-util \
    -d 0483:df11 \
    -a 0 \
    -s 0x08000000:leave \
    -D ~/katapult/out/katapult.bin
```

Anschließend das Board ausschalten,
BOOT0 wieder mit GND verbinden und neu starten.

### Katapult-Bootloader manuell aktivieren

Wenn die entsprechende Funktion beim Kompilieren
aktiviert wurde, kann Katapult durch zweimaliges
kurzes Betätigen des Reset-Tasters innerhalb
von ungefähr 500 ms gestartet werden.

Bei einem USB-Katapult sollte anschließend
ein Katapult-Gerät erscheinen:

```bash
ls /dev/serial/by-id/
```

### Klipper über Katapult USB flashen

Klipper zuvor mit dem passenden
Bootloader-Offset kompilieren.

```bash
sudo systemctl stop klipper

python3 ~/katapult/scripts/flashtool.py \
    -d /dev/serial/by-id/usb-katapult_DEINE_ID \
    -f ~/klipper/out/klipper.bin
```

Anschließend den Klipper-Dienst starten:

```bash
sudo systemctl start klipper
```

### Klipper über Katapult CAN flashen

CAN-Geräte im Bootloader-Modus abfragen:

```bash
python3 ~/katapult/scripts/flashtool.py \
    -i can0 \
    -q
```

::: info CAN-Abfrage
Bei der Erstidentifikation sollte möglichst nur
ein noch nicht konfigurierter CAN-Knoten abgefragt
werden, um Konflikte zu vermeiden.
:::

Firmware flashen:

```bash
sudo systemctl stop klipper

python3 ~/katapult/scripts/flashtool.py \
    -i can0 \
    -u DEINE_CAN_UUID \
    -f ~/klipper/out/klipper.bin

sudo systemctl start klipper
```

### CAN-Bridge über Katapult aktualisieren

Bei Verwendung eines USB-Katapult kann die
Bridge softwareseitig in den Bootloader-Modus
versetzt werden.

```bash
sudo systemctl stop klipper

python3 ~/katapult/scripts/flashtool.py \
    -i can0 \
    -u DEINE_CHEETAH_UUID \
    -r
```

Das CAN-Interface verschwindet vorübergehend,
da die Bridge nicht mehr aktiv ist.

Katapult-Gerät ermitteln:

```bash
ls /dev/serial/by-id/
```

Firmware über USB flashen:

```bash
python3 ~/katapult/scripts/flashtool.py \
    -d /dev/serial/by-id/usb-katapult_DEINE_ID \
    -f ~/klipper/out/klipper.bin
```

CAN-Interface überprüfen:

```bash
ip -details -statistics link show can0
```

Klipper erneut starten:

```bash
sudo systemctl start klipper
```

## Beispielkonfigurationen

::: warning Beispielkonfigurationen
Die folgenden Konfigurationen dienen als Referenz
für die Pinbelegung.

Motorströme, Bewegungsrichtungen, Sensoren,
Temperaturgrenzen und Bewegungsparameter müssen
an die tatsächliche Hardware angepasst werden.

Es handelt sich nicht um vollständige,
druckbereite Klipper-Konfigurationen.
:::

### MCU über USB

```ini
[mcu]
serial: /dev/serial/by-id/usb-Klipper_stm32f446xx_DEINE_ID
```

### MCU über CAN

```ini
[mcu]
canbus_uuid: DEINE_CHEETAH_UUID
canbus_interface: can0
```

### CAN-Bridge mit Toolhead

```ini
[mcu]
canbus_uuid: DEINE_CHEETAH_UUID
canbus_interface: can0

[mcu EBBCan]
canbus_uuid: DEINE_TOOLHEAD_UUID
canbus_interface: can0
```

### Board-Pin-Aliases

Die Pinbelegung kann zentral über einen
`board_pins`-Abschnitt verwaltet werden.

```ini
[board_pins cheetah_v3]
mcu: mcu
aliases:
    X_STEP=PC0, X_DIR=PC1, X_EN=PC3,
    Y_STEP=PC14, Y_DIR=PC13, Y_EN=PC15,
    Z_STEP=PB4, Z_DIR=PB5, Z_EN=PC2,
    E_STEP=PB2, E_DIR=PA15, E_EN=PD2,

    TMC_UART=PB3,

    X_STOP=PA2,
    Y_STOP=PA3,
    Z_STOP=PC4,

    HE0=PC7,
    HB=PC8,

    T0=PC5,
    T1=PB0,
    T2=PB1,

    FAN0=PA14,
    FAN1=PA13,
    FAN2=PA8,

    PROBE=PA0,
    FIL_DET=PA1,
    RGB=PC9,

    EXP1_1=<5V>, EXP1_2=<GND>,
    EXP1_3=PB7, EXP1_4=PB6,
    EXP1_5=PB14, EXP1_6=PB13,
    EXP1_7=PB12, EXP1_8=PB15,
    EXP1_9=PC6, EXP1_10=PB10,

    EXP2_1=<5V>, EXP2_2=<GND>,
    EXP2_3=<RST>, EXP2_4=PC12,
    EXP2_5=PA7, EXP2_6=PC11,
    EXP2_7=PA4, EXP2_8=PC10,
    EXP2_9=PA5, EXP2_10=PA6,

    EXP3_1=PB10, EXP3_2=PC6,
    EXP3_3=PC10, EXP3_4=PB14,
    EXP3_5=PC11, EXP3_6=PB13,
    EXP3_7=PB12, EXP3_8=PB15,
    EXP3_9=<GND>, EXP3_10=<5V>
```

### TMC2209

```ini
[tmc2209 stepper_x]
uart_pin: PB3
uart_address: 0
run_current: 0.600

[tmc2209 stepper_y]
uart_pin: PB3
uart_address: 1
run_current: 0.600

[tmc2209 stepper_z]
uart_pin: PB3
uart_address: 2
run_current: 0.600

[tmc2209 extruder]
uart_pin: PB3
uart_address: 3
run_current: 0.500
```

### Mechanische Endstops

Die notwendige Signalinvertierung hängt von
der Verdrahtung und dem verwendeten Schalter ab.

```ini
# X
endstop_pin: ^PA2

# Y
endstop_pin: ^PA3

# Z
endstop_pin: ^PC4
```

### Sensorless Homing

Beispiel für die X-Achse:

```ini
[stepper_x]
# Weitere Stepper-Parameter erforderlich
endstop_pin: tmc2209_stepper_x:virtual_endstop
homing_retract_dist: 0

[tmc2209 stepper_x]
uart_pin: PB3
uart_address: 0
diag_pin: ^PA2
run_current: 0.600
driver_SGTHRS: 100
```

`driver_SGTHRS` muss individuell kalibriert werden.

Der X-DIAG-Jumper muss gesetzt sein.

### Lüfter

```ini
[fan]
pin: PA14

[heater_fan hotend_fan]
pin: PA13
heater: extruder
heater_temp: 50

[controller_fan electronics_fan]
pin: PA8
idle_timeout: 60
```

### Temperatursensor der MCU

```ini
[temperature_sensor cheetah_mcu]
sensor_type: temperature_mcu
sensor_mcu: mcu
```

### Externer Temperatursensor

Beispiel für einen kompatiblen 100-kΩ-Thermistor
am Anschluss T2:

```ini
[temperature_sensor chamber]
sensor_type: Generic 3950
sensor_pin: PB1
pullup_resistor: 4700
```

### Neopixel

```ini
[neopixel cheetah_rgb]
pin: PC9
chain_count: 1
color_order: GRB
initial_RED: 0.0
initial_GREEN: 0.0
initial_BLUE: 0.0
```

### BLTouch

```ini
[bltouch]
sensor_pin: ^PC4
control_pin: PA0
```

Die mechanischen Offsets und die weitere
Z-Homing-Konfiguration müssen separat
ergänzt werden.

## Bekannte Probleme

### Falscher Quarz bei der Firmware-Kompilierung

Das Cheetah V3.0 verwendet einen
externen 12-MHz-Quarz.

Die Auswahl eines 8-MHz-Quarzes kann
zu einer nicht funktionierenden Kommunikation führen.

### Vertauschte TMC2209-Adressen

In einzelnen Herstellerdateien sind
die UART-Adressen von Y und Z vertauscht.

Die korrekte Zuordnung lautet:

| Achse | UART-Adresse |
| --- | --- |
| X | 0 |
| Y | 1 |
| Z | 2 |
| E | 3 |

### TMC2209 UART-Kommunikation funktioniert nicht

Mögliche Ursachen:

- Fehlende Hauptversorgung
- Falsche UART-Adresse
- Falscher UART-Pin
- Unpassende Board-Revision
- Hardwaredefekt

Der gemeinsame UART-Pin lautet `PB3`.

### MCU wird nach dem Flashen nicht erkannt

Mögliche Ursachen:

- Falscher Bootloader-Offset
- Falsche Clock Reference
- BOOT0 befindet sich weiterhin auf 3,3 V
- Falsche Kommunikationsschnittstelle
- Unpassende Logikspannungsversorgung
- USB-Kabel ohne Datenleitungen

### CAN-Gerät erscheint nicht unter /dev/serial/by-id

Dies ist bei einer Firmware im CAN-Modus
oder USB-to-CAN-Bridge-Modus正常.

Die MCU wird in diesen Betriebsarten anhand
ihrer CAN-UUID identifiziert.

### CAN-UUID wird nicht angezeigt

Mögliche Ursachen:

- Falsche CAN-Pins in der Firmware
- Unterschiedliche CAN-Bitraten
- Fehlende Terminierung
- Vertauschte CAN-H- und CAN-L-Leitungen
- Fehlende Spannungsversorgung eines CAN-Knotens
- Gerät wurde bereits von Klipper initialisiert

Bereits initialisierte CAN-Knoten werden von
`canbus_query.py` nicht erneut angezeigt.

### CAN-Interface verschwindet bei Neustart

Bei Verwendung des Cheetah im Bridge-Modus
verschwindet das zugehörige Linux-CAN-Interface
während eines MCU-Resets vorübergehend.

Die Verwendung von `allow-hotplug` stellt bei
ifupdown-basierten Systemen die automatische
Reaktivierung sicher.

### Fehlerhafte Pinbelegung bei älteren Konfigurationen

Cheetah V1.x, V2.0 und V3.0 verwenden
unterschiedliche Microcontroller- und Pinbelegungen.

Konfigurationsdateien älterer Revisionen
dürfen nicht ungeprüft übernommen werden.

### Gemeinsam verwendete Probe-Pins

BLTouch und PROBE verwenden teilweise
dieselben MCU-Pins.

Eine doppelte oder widersprüchliche
Belegung in der Klipper-Konfiguration
ist zu vermeiden.

### Abweichende EXP-Bezeichnungen

Die EXP1- und EXP2-Bezeichnungen
im Schaltplan stimmen teilweise nicht
mit der realen Platinenbeschriftung überein.

Die reale Board-Revision und Anschlussorientierung
sollten vor der Verwendung überprüft werden.

## Downloads und Quellen

### Hersteller

- [FYSETC – Offizielle Website](https://www.fysetc.com/)
- [FYSETC Cheetah V3.0 – Wiki](https://wiki.fysetc.com/docs/Cheatah_Board_V30/)
- [FYSETC Cheetah V3.0 – GitHub Repository](https://github.com/FYSETC/Cheetah_V3.0)

### Hardware

- [Originalschaltplan – PDF](https://github.com/FYSETC/Cheetah_V3.0/blob/main/Hardware/CHEETAH%20V3.0_SCH.pdf)
- [Komponentenpositionen – PDF](https://github.com/FYSETC/Cheetah_V3.0/blob/main/Hardware/CHEETAH%20V3.0%20Position.pdf)
- [Gerber-Dateien](https://github.com/FYSETC/Cheetah_V3.0/blob/main/Hardware/CHEETAH%20V3.0_Gerber.rar)
- [3D-Modell – STEP](https://github.com/FYSETC/Cheetah_V3.0/blob/main/Hardware/Cheetah_V3.0.step)
- [Platinenoberseite](https://github.com/FYSETC/Cheetah_V3.0/blob/main/images/Cheetah_Top.jpg)
- [Platinenunterseite mit Pinbeschriftung](https://github.com/FYSETC/Cheetah_V3.0/blob/main/images/Cheetah_Bot.jpg)

### Datenblätter

- [STM32F446RC – STMicroelectronics](https://www.st.com/en/microcontrollers-microprocessors/stm32f446rc.html)
- [STM32F446 – Datenblatt](https://www.st.com/resource/en/datasheet/stm32f446rc.pdf)
- [SN65HVD230 – Texas Instruments](https://www.ti.com/product/SN65HVD230)

### Firmware und Konfigurationsdateien

- [Klipper](https://github.com/Klipper3d/klipper)
- [Kalico](https://github.com/KalicoCrew/kalico)
- [Katapult](https://github.com/Arksine/katapult)
- [FYSETC Klipper-Beispielkonfiguration](https://github.com/FYSETC/Cheetah_V3.0/blob/main/Software/klipper_cheetahv3_EN.cfg)
- [FYSETC Marlin-Pinfile](https://github.com/FYSETC/Cheetah_V3.0/blob/main/Software/pins_FYSETC_CHEETAH_V30.h)
- [Klipper STM32 Buildoptionen](https://github.com/Klipper3d/klipper/blob/master/src/stm32/Kconfig)
- [Katapult STM32 Buildoptionen](https://github.com/Arksine/katapult/blob/master/src/stm32/Kconfig)

### Weiterführende Dokumentation

- [Klipper – CAN-Bus](https://www.klipper3d.org/CANBUS.html)
- [Klipper – CAN-Bus Troubleshooting](https://www.klipper3d.org/CANBUS_Troubleshooting.html)
- [Klipper – Bootloaders](https://www.klipper3d.org/Bootloaders.html)
- [Klipper – Bootloader Entry](https://www.klipper3d.org/Bootloader_Entry.html)
- [Klipper – Configuration Reference](https://www.klipper3d.org/Config_Reference.html)
- [Klipper – TMC Drivers](https://www.klipper3d.org/TMC_Drivers.html)