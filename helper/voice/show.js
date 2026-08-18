const { ContainerBuilder, MessageFlags } = require("discord.js");

module.exports = {
  name: "show",
  category: "voice",

  execute(client, message) {
    const msg = new ContainerBuilder()
      .addTextDisplayComponents((textDisplay) => textDisplay.setContent(`## Help Info`))
      .addSeparatorComponents((separator) => separator)
      .addTextDisplayComponents(
        (textDisplay) =>
          textDisplay.setContent(
            `Command ini diperuntukan untuk menampilkan voice ke semua member (meskipun begitu orang yang tak memiliki ijin join voice tetap tidak akan bisa masuk)`,
          ),
        (textDisplay) => textDisplay.setContent(`Example: ` + `\n\`hvoice show\``),
      );

    message.reply({
      components: [msg],
      flags: MessageFlags.IsComponentsV2,
      allowedMentions: { parse: [] },
    });
  },
};
