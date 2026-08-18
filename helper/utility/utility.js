const { ContainerBuilder, MessageFlags } = require("discord.js");

module.exports = {
  name: "utility",
  category: "utility",

  execute(client, message) {
    const commandsHelperKeys = Array.from(client.commandsHelper.values())
      .filter((helper) => {
        const notHelp = helper.name !== "help";
        const notUtility = helper.name !== "utility";
        const isUtilityCategory = helper.category === "utility";

        return notHelp && notUtility && isUtilityCategory;
      })
      .map((helper) => helper.name);
    const commandsHelperString = commandsHelperKeys.join(`\`\n\``);

    const msg = new ContainerBuilder()
      .addTextDisplayComponents((textDisplay) => textDisplay.setContent(`## Help Info`))
      .addSeparatorComponents((separator) => separator)
      .addTextDisplayComponents(
        (textDisplay) =>
          textDisplay.setContent(
            `Ini adalah sebuah kategori untuk command umum. Kumpulan command yang berkategori ini akan membantu kamu dalam hal umum.`,
          ),

        (textDisplay) => textDisplay.setContent(`Example: ` + `\n\`h[command]\`` + `\n\`hping\``),
        (textDisplay) => textDisplay.setContent(`Command: ` + `\n\`${commandsHelperString}\``),
      );

    message.reply({ components: [msg], flags: MessageFlags.IsComponentsV2 });
  },
};
