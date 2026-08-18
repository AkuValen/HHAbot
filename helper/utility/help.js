const { ContainerBuilder, MessageFlags } = require("discord.js");

module.exports = {
  name: "help",
  category: "utility",

  execute(client, message) {
    const categoryHelperKeys = Array.from(client.commandsHelper.values()).map(
      (helper) => helper.category,
    );
    const categoryHelper = [...new Set(categoryHelperKeys)];
    const categoryHelperString = categoryHelper.join(`\`\n\``);

    const msg = new ContainerBuilder()
      .addTextDisplayComponents((textDisplay) => textDisplay.setContent(`## Help Info`))
      .addSeparatorComponents((separator) => separator)
      .addTextDisplayComponents(
        (textDisplay) =>
          textDisplay.setContent(
            `Command ini diperuntukan untuk membantu kamu mengenali semua command yang bisa kamu pakai.`,
          ),
        (textDisplay) =>
          textDisplay.setContent(
            `Example: ` +
              `\n\`hhelp [category] [command]\`` +
              `\n\`hhelp [category]\`` +
              `\n\`hhelp voice hide\`` +
              `\n\`hhelp voice\`` +
              `\n\`hhelp utility\``,
          ),
        (textDisplay) => textDisplay.setContent(`Category: ` + `\n\`${categoryHelperString}\``),
      );

    message.reply({ components: [msg], flags: MessageFlags.IsComponentsV2 });
  },
};
