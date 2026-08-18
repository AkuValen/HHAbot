const { ContainerBuilder, MessageFlags } = require("discord.js");

module.exports = {
  name: "hide",
  category: "voice",

  execute(client, message) {
    const msg = new ContainerBuilder()
      .addTextDisplayComponents((textDisplay) => textDisplay.setContent(`## Help Info`))
      .addSeparatorComponents((separator) => separator)
      .addTextDisplayComponents(
        (textDisplay) =>
          textDisplay.setContent(
            `Command ini diperuntukan untuk menyembunyikan voice dari semua member (terkecuali admin dan orang yang memiliki ijin join voice kamu)`,
          ),
        (textDisplay) => textDisplay.setContent(`Example: ` + `\n\`hvoice hide\``),
      );

    message.reply({
      components: [msg],
      flags: MessageFlags.IsComponentsV2,
      allowedMentions: { parse: [] },
    });
  },
};
