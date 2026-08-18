const {
  ContainerBuilder,
  MessageFlags,
  ButtonStyle,
  ActionRowBuilder,
  ButtonBuilder,
} = require("discord.js");

module.exports = {
  name: "test",
  category: "admin",

  async execute(client, message, args) {
    const id = "1262231741125628018";
    const testChat = client.channels.cache.get(id);

    const msg = `Ada update baru guys! Baca ke <#1513202514294472814> yaa.. <@&1524104307023286404>`;

    testChat.send(msg);
  },
};
