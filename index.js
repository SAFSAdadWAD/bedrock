const { createClient } = require('bedrock-protocol')

const client = createClient({
  host: 'anagrafe.aternos.me', // es: mc.tuoserver.aternos.me
  port: 38020,                  // porta Bedrock (di solito 19132)
  username: 'BotRender123'      // nome del bot
})

client.on('join', () => {
  console.log('Bot entrato nel server!')
})

client.on('text', (packet) => {
  console.log('Chat:', packet.message)
})

// auto-reconnect semplice
client.on('disconnect', (packet) => {
  console.log('Disconnesso:', packet)
  setTimeout(() => {
    process.exit(1) // Render lo riavvierà automaticamente
  }, 3000)
})
