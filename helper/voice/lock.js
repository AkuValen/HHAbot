const { ContainerBuilder, MessageFlags } = require("discord.js");

module.exports = {
  name: "lock",
  category: "voice",

  execute(client, message) {
    const msg = new ContainerBuilder()
      .addTextDisplayComponents((textDisplay) => textDisplay.setContent(`## Help Info`))
      .addSeparatorComponents((separator) => separator)
      .addTextDisplayComponents(
        (textDisplay) =>
          textDisplay.setContent(
            `Command ini diperuntukan untuk menutup akses atau mencabut akses join voice kepada seseorang atau lebih yang kamu tag`,
          ),
        (textDisplay) =>
          textDisplay.setContent(
            `Example: ` +
              `\n\`hvoice close @[orang1] @[orang2]\`` +
              `\n hvoice close <@781738737758765058> <@532194045934567424>`,
          ),
      );

    message.reply({
      components: [msg],
      flags: MessageFlags.IsComponentsV2,
      allowedMentions: { parse: [] },
    });
  },
};
