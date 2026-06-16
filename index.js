const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildPresences,
    GatewayIntentBits.DirectMessages
  ],
  partials: ["CHANNEL"]
});

const TOKEN = process.env.TOKEN;

client.on("ready", () => {
  console.log(`Бот запущен как ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  // !хелп
  if (message.content === "!хелп") {
    const members = await message.guild.members.fetch();

    let sent = 0;

    members.forEach(member => {
      if (!member.user.bot && member.presence?.status === "online") {
        member.send(`🚨 НУЖНА ПОМОЩЬ!\n\nИгрок ${message.author.tag} вызвал помощь на сервере.`)
          .then(() => sent++)
          .catch(() => {});
      }
    });

    message.channel.send(`📩 ЛС отправлены онлайн игрокам: ${sent}`);
  }

  // !гв
  if (message.content === "!гв") {
    message.channel.send("⚔️ ГВ НАЧАЛОСЬ! ВСЕ БЫСТРО В СБОР!");
  }
});

client.login(TOKEN);
