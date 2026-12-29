# Server Activity Alert

A lightweight Windows Node.js script that sends a desktop notification and plays a custom sound alert when a specific number of players are online on a Minecraft server.

Made by **[PolandBall_YT](https://github.com)**.

## Requirements

* **Windows 10 / 11** (Required for PowerShell audio playback and desktop toast notifications)
* **[Node.js](https://nodejs.org)**

## Setup & Usage

1. Download and install [Node.js](https://nodejs.org).
2. Download or clone this repository.
3. Open `index.js` in any text editor and edit **only** the `CONFIG` section at the top of the file:

```javascript
const server = "IP.HERE"      // Server IP
const port = 12345            // Server Port

const ignoreUser = "USERNAME" // If this user is online, no notifications are sent
const minPlayers = 3          // Minimum players required to trigger notifications

const alertTitle = "Server Activity Alert!" // Notification title
const alertMessage = (count) => `⚠ ${count} players online` // Notification message
const cooldownMinutes = 5 // Minutes to wait before sending another alert
```

4. Double-click **`start.bat`** to automatically install dependencies and start the script.

## Customization

* **Notification Title & Message:** Edit `alertTitle` and `alertMessage` in `index.js`. Keep `${count}` where you want the live player count to appear.
* **Cooldown:** Change `cooldownMinutes` in `index.js` to set how many minutes to wait before sending another alert.
* **Custom Sound:** Replace `alert.wav` in the folder with any other `.wav` audio file of the same name.

