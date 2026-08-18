const { ContainerBuilder, MessageFlags } = require("discord.js");

module.exports = {
  name: "open",
  category: "voice",

  execute(client, message) {
    const msg = new ContainerBuilder()
      .addTextDisplayComponents((textDisplay) => textDisplay.setContent(`## Help Info`))
      .addSeparatorComponents((separator) => separator)
      .addTextDisplayComponents(
        (textDisplay) =>
          textDisplay.setContent(
            `Command ini diperuntukan untuk membuka akses atau memberikan akses join voice kepada seseorang atau lebih yang kamu tag`,
          ),
        (textDisplay) =>
          textDisplay.setContent(
            `Example: ` +
              `\n\`hvoice open @[orang1] @[orang2]\`` +
              `\n hvoice open <@781738737758765058> <@532194045934567424>`,
          ),
      );

    message.reply({
      components: [msg],
      flags: MessageFlags.IsComponentsV2,
      allowedMentions: { parse: [] },
    });
  },
};
