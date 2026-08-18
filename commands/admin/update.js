const {
  ContainerBuilder,
  SeparatorSpacingSize,
  SectionBuilder,
  ButtonBuilder,
  ButtonStyle,
  MessageFlags,
  ComponentType,
} = require("discord.js");

module.exports = {
  name: "update",
  category: "admin",

  async execute(client, message, args) {
    const generalChatId = client.generalChatId;
    const generalChat = client.channels.cache.get(generalChatId);

    const msg = new ContainerBuilder().addTextDisplayComponents((textDisplay) =>
      textDisplay.setContent(
        `Ada update baru guys! Baca ke <#1513202514294472814> yaa..\n<@&1524104307023286404>`,
      ),
    );

    await generalChat.send({
      components: [msg],
      flags: MessageFlags.IsComponentsV2,
    });

    const successMsg = new ContainerBuilder()
      .addTextDisplayComponents((textDisplay) => textDisplay.setContent("## Update Info"))
      .addSeparatorComponents((separator) => separator)
      .addTextDisplayComponents((textDisplay) =>
        textDisplay.setContent(`Update berhasil dikirim!`),
      );

    await message.reply({
      components: [successMsg],
      flags: MessageFlags.IsComponentsV2,
    });
  },
};
