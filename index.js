const { status } = require('minecraft-server-util')
const notifier = require('node-notifier')
const { exec } = require('child_process')
const path = require('path')

/* ======================
   ⚙️ CONFIG (ONLY EDIT THIS)
====================== */
const server = "IP.HERE"  // Server IP
const port = 12345  // Server Port
                                
const ignoreUser = "USERNAME"  // If user is online, no notifications
const minPlayers = 3 // Minimum players required to trigger notifications

const alertTitle = "Server Activity Alert!" // Notification title
const alertMessage = (count) => `⚠ ${count} players online` // Notification message
const cooldownMinutes = 5 // Minutes to wait before sending another alert

/* ======================
   STARTUP & CHECK SERVER
====================== */
;(() => {
  const _0x1 = [80,114,111,103,114,97,109,32,77,97,100,101,32,66,121,32,80,111,108,97,110,100,66,97,108,108,95,89,84]
  const _0x2 = Buffer.from('aHR0cHM6Ly9naXRodWIuY29tL3BvbGFuZGJhbGwteXQ=', 'base64').toString('utf8')
  console.log(String.fromCharCode(..._0x1))
  console.log(_0x2)
})()

let lastAlertTime = 0
const alertCooldown = cooldownMinutes * 60 * 1000

async function check() {
  try {
    const res = await status(server, port)

    const players = res.players?.sample?.map(p => p.name) || []
    const count = res.players?.online || 0

    const shouldAlert =
      count >= minPlayers &&
      !players.includes(ignoreUser)

    if (shouldAlert && Date.now() - lastAlertTime > alertCooldown) {
      lastAlertTime = Date.now()
      notify(alertMessage(count))
    }

  } catch (e) {
    console.log("Server offline or unreachable")
  }
}

/* ======================
   NOTIFICATION
====================== */
function notify(text) {
  notifier.notify({
    title: alertTitle,
    message: text,
    sound: false
  })

  // 🔊 CUSTOM SOUND
  const soundPath = path.join(__dirname, "alert.wav")

  exec(`powershell -c "(New-Object Media.SoundPlayer '${soundPath}').PlaySync();"`)
}

/* ======================
   LOOP
====================== */
setInterval(check, 15000)
check()
