const { REST, Routes } = require("discord.js");
require("dotenv").config();

const fs = require("node:fs");
const path = require("node:path");

const token = process.env.TOKEN;
const clientId = process.env.CLIENT_ID;
const guildId = process.env.GUILD_ID;

const commands = [];
const commandsPath = path.join(__dirname, "commands");

for (const folder of fs.readdirSync(commandsPath)) {
  if (folder === "admin") continue;

  const folderPath = path.join(commandsPath, folder);

  for (const file of fs.readdirSync(folderPath).filter((file) => file.endsWith(".js"))) {
    const filePath = path.join(folderPath, file);

    const command = require(filePath);

    if ("data" in command && "execute" in command) {
      commands.push(command.data.toJSON());
    } else {
      console.log(`[!] data command pada ${filePath} tidak valid`);
    }
  }
}

const rest = new REST({ version: "10" }).setToken(token);

(async () => {
  try {
    console.log(`[?] Memproses ${commands.length} command(s) '/'`);

    const data = await rest.put(Routes.applicationGuildCommands(clientId, guildId), {
      body: commands,
    });
    // Gunakan "Routes.applicationCommand(clientId)" untuk publikasi command(s) secara global

    console.log(`[#] Proses ${data.length} command(s) '/', berhasil`);
  } catch (error) {
    console.error(error);
  }
})();
