const bedrock = require('node-minecraft-protocol')

const client = bedrock.createClient({
    host: 'A4LL.aternos.me', // Seu IP do Aternos
    port: 24158,                // Sua Porta do Aternos
    username: 'Bot_GitHub',
    offline: true,
    version: '1.26.3.1'           // Versão do seu servidor
})

client.on('spawn', () => {
    console.log('Bot conectado!')
    setTimeout(() => {
        console.log('Saindo para evitar ban do GitHub...');
        process.exit(0); 
    }, 300000); // Fica 5 minutos online
})
