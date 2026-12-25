# Smart Multiplug: Power Monitoring and Billing with an ESP32

An IoT multiplug that measures the power used by each appliance, works out the electricity bill in BDT and lets you switch sockets on and off from a web dashboard.

[![Watch the showcase video](docs/showcase-cover.jpg)](docs/showcase.mp4)

![Dashboard](docs/dashboard.jpg)

## Features

- Live voltage, current and power for every socket
- Remote on/off control through relays
- Daily and monthly energy use and cost, per socket and in total
- Alerts for high usage, high cost and peak hours (6 to 11 PM)
- Cost-saving suggestions and CSV export
- Small OLED screen on the device itself

## Measured results

| Measure | Result |
| --- | --- |
| Power error, 1000 W iron | 2.14% |
| Power error, 250 W bulb | 5.6% |
| Remote relay control | over 97% successful |
| Average dashboard delay | 480 ms |
| Prototype cost | about 2000 BDT (17.40 USD) |

## Hardware

| Prototype | On-device display |
| --- | --- |
| <img src="docs/prototype.jpg" alt="Prototype" width="380"> | <img src="docs/oled-display.jpg" alt="OLED display" width="380"> |

ESP32, two ACS712 current sensors, one ZMPT101B voltage sensor, two relays and a 128x64 OLED display. The circuit is in [docs/circuit.png](docs/circuit.png).

> **Safety:** this project switches mains voltage, which can kill. Do not build or open it without proper insulation, a fuse and someone qualified in electrical work.

## How it works

```
Sensors -> ESP32 --HTTP--> Node.js server --WebSocket--> Web dashboard
Relays  <- ESP32 <--HTTP-- relay state    <------------- on/off switch
                               |
                            SQLite
```

## Try it without hardware

You need Node.js 18 or newer.

```bash
git clone https://github.com/Akib-Osmani/smart-multiplug-system.git
cd smart-multiplug-system/software
npm install
npm start            # dashboard on http://localhost:3000
```

In a second terminal, start a pretend device that sends made-up readings:

```bash
npm run simulate
```

Switch on Port 1 or Port 2 in the dashboard and watch the values change. The dashboard pictures on this page were taken this way.

## Use the real device

1. Open `hardware/esp32-main.ino` in the Arduino IDE. For the ESP32-C3 board use `esp32_c3_stable_fixed.ino`.
2. Set your own Wi-Fi name, Wi-Fi password and server address at the top. Do not commit them.
3. Install the ArduinoJson, Adafruit GFX and Adafruit SSD1306 libraries, then upload.

## Project structure

```
hardware/    ESP32 programs
software/    server.js (API, billing, alerts), public/ (dashboard), simulate-device.js
docs/        pictures and circuit
```

The API and database tables are described in [software/README.md](software/README.md).

## Known limits

- The API has no login, so run it only on a network you trust.
- PDF export is switched off. Use CSV.
- Ports 3 and 4 are shown for future use. The prototype has two sockets.

## Team

M. R. I. Shadhin, A. Osmani, M. M. Nasif, S. S. Eshita and U. U. Nasiba, Department of CSE, American International University-Bangladesh.

Related paper: *A Unified IoT Platform for Device-Level Power Monitoring and Automated Billing using a Real-Time Web Dashboard*, Akib Osmani and Md. Rashedul Islam Shadhin.
