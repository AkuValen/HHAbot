const { EmbedBuilder } = require("discord.js");
const { ContainerBuilder, MessageFlags } = require("discord.js");

const fs = require("node:fs");
const path = require("node:path");

module.exports = {
  name: "messageCreate",

  async execute(client, message) {
    const prefix = client.config.prefix;

    const adminId = client.config.adminId;
    const guardChannelId = client.config.guardChannelId;

    if (message.channel.id === guardChannelId) {
      return executeGuard(client, message, adminId);
    }

    if (!message.content.startsWith(prefix)) return;
    if (message.author.bot) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();

    const command = client.prefixCommands.get(commandName);

    if (!command) return;
    if (command.category === "admin" && message.author.id !== adminId) return;

    await command.execute(client, message, args);
  },
};

async function executeGuard(client, message, adminId) {
  if (message.author.id === message.client.user.id) return;
  if (message.author.id === adminId) return;
  if (message.author.bot) {
    return message.delete();
  }

  const logChannel = client.channels.cache.get(client.config.botLogId);

  try {
    await message.member.ban({
      reason: "Mengirim pesan di dalam channel guard",
      deleteMessageSeconds: 60,
    });
  } catch (error) {
    console.error(error);
  }

  await logChannel.send({
    components: [
      new ContainerBuilder()
        .addTextDisplayComponents((textDisplay) => textDisplay.setContent(`## User diban`))
        .addSeparatorComponents((separator) => separator)
        .addTextDisplayComponents((textDisplay) =>
          textDisplay.setContent(
            `<@${message.author.id}> (${message.author.tag}), mengirim pesan di dalam channel guard`,
          ),
        ),
    ],
    flags: MessageFlags.IsComponentsV2,
  });
}
