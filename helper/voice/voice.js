const { ContainerBuilder, MessageFlags } = require("discord.js");

module.exports = {
  name: "voice",
  category: "voice",

  execute(client, message) {
    const commandsHelperKeys = Array.from(client.commandsHelper.values())
      .filter((helper) => {
        const notVoice = helper.name !== "voice";
        const isVoiceCategory = helper.category === "voice";

        return notVoice && isVoiceCategory;
      })
      .map((helper) => helper.name);
    const commandsHelperString = commandsHelperKeys.join(`\`\n\``);

    const msg = new ContainerBuilder()
      .addTextDisplayComponents((textDisplay) => textDisplay.setContent(`## Help Info`))
      .addSeparatorComponents((separator) => separator)
      .addTextDisplayComponents(
        (textDisplay) =>
          textDisplay.setContent(
            `Ini adalah sebuah kategori untuk command saat kamu berada di dalam voice (voice custom). Kumpulan command yang berkategori ini akan membantu kamu meng-custom voice kamu.`,
          ),

        (textDisplay) => textDisplay.setContent(`Example: ` + `\n\`hvoice [command]\``),
        (textDisplay) => textDisplay.setContent(`Command: ` + `\n\`${commandsHelperString}\``),
        (textDisplay) =>
          textDisplay.setContent(
            `**note: ** ` +
              `Untuk voice custom sendiri merupakan voice pribadi (orang yang tidak memiliki ijin tidak akan bisa join voice kamu).`,
          ),
      );

    message.reply({ components: [msg], flags: MessageFlags.IsComponentsV2 });
  },
};
