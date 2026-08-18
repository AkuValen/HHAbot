const { ContainerBuilder, MessageFlags } = require("discord.js");
const moment = require("moment-timezone");

module.exports = {
  name: "help",
  category: "utility",

  async execute(client, message, args) {
    const helperCategory = args.shift()?.toLowerCase();
    const helperName = args.shift()?.toLowerCase();
    let helper = await client.commandsHelper.get(helperName);

    if (!helperName) {
      helper = await client.commandsHelper.get(helperCategory);
    }
    if (!helperCategory) {
      helper = await client.commandsHelper.get("help");
    }

    if (!helper) {
      message.reply(`Command kamu tidak valid!`);
      return;
    }

    helper.execute(client, message);
  },
};
