const { ContainerBuilder, MessageFlags } = require("discord.js");

module.exports = {
  name: "ping",
  category: "utility",

  execute(client, message) {
    const msg = new ContainerBuilder()
      .addTextDisplayComponents((textDisplay) => textDisplay.setContent(`## Help Info`))
      .addSeparatorComponents((separator) => separator)
      .addTextDisplayComponents((textDisplay) =>
        textDisplay.setContent(
          `Command ini diperuntukan untuk mengetes apakah bot merespon atau tidak.`,
        ),
      );

    message.reply({
      components: [msg],
      flags: MessageFlags.IsComponentsV2,
      allowedMentions: { parse: [] },
    });
  },
};
