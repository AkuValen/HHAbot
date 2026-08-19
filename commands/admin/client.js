const {
  ContainerBuilder,
  MessageFlags,
  ButtonStyle,
  ActionRowBuilder,
  ButtonBuilder,
} = require("discord.js");

module.exports = {
  name: "client",
  category: "admin",

  async execute(client, message, args) {
    const authorId = message.author.id;
    const adminId = client.config.adminId;
    const clientId = message.client.user.id;

    message.reply("authorId: " + authorId + "\nadminId: " + adminId + "\nclientId: " + clientId);
  },
};
