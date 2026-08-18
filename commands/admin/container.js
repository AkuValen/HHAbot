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
  name: "container",
  category: "admin",

  async execute(client, message, args) {
    if (args.length === 0) {
      const helper = await containerHelper();
      await message.reply({
        components: [helper],
        flags: MessageFlags.IsComponentsV2,
      });
      return;
    }

    let rawArgs = args.join(" ").trim();

    const channelIdRegex = /\d+/;
    const match = rawArgs.match(channelIdRegex);
    const channelId = match[0];
    const targetChannel = client.channels.cache.get(channelId);

    if (!targetChannel) {
      await message.reply({
        components: [channelMissing(channelId)],
        flags: MessageFlags.IsComponentsV2,
      });
      return;
    }

    rawArgs = rawArgs.replace(channelIdRegex, "").trim();

    const codeBlockRegex = /^```(?:[a-zA-Z-]+\n)?([\s\S]*?)```$/;
    const codeBlock = rawArgs.match(codeBlockRegex);

    let jsonString;
    if (codeBlock) {
      jsonString = codeBlock[1].trim();
    } else {
      jsonString = rawArgs;
    }

    const msg = await containerBuilder(jsonString);
    const confirmation = containerSender(channelId);

    await message.channel.send({
      components: [msg],
      flags: MessageFlags.IsComponentsV2,
    });
    const response = await message.reply({
      components: [confirmation],
      flags: MessageFlags.IsComponentsV2,
    });

    const collector = await response.awaitMessageComponent();

    if (collector.customId === "send_container") {
      await targetChannel.send({ components: [msg], flags: MessageFlags.IsComponentsV2 });

      await collector.update({
        components: [containerSuccess()],
        flags: MessageFlags.IsComponentsV2,
      });
      return;
    }

    if (collector.customId === "cancel_container") {
      await collector.update({
        components: [containerCancel()],
        flags: MessageFlags.IsComponentsV2,
      });
      return;
    }
  },
};

async function containerBuilder(jsonString) {
  let container = new ContainerBuilder();

  const data = JSON.parse(jsonString);

  if (Array.isArray(data.components)) {
    for (const comp of data.components) {
      // Text Display
      if (comp.type === "text" && comp.content) {
        container.addTextDisplayComponents((textDisplay) => textDisplay.setContent(comp.content));
      }

      // Separator
      else if (comp.type === "separator") {
        container.addSeparatorComponents((separator) => {
          if (comp.divider === false) {
            separator.setDivider(false);
          }

          if (comp.size === "large") {
            separator.setSpacing(SeparatorSpacingSize.Large);
          } else {
            separator.setSpacing(SeparatorSpacingSize.Small);
          }

          return separator;
        });
      }

      //Button
      else if (comp.type === "button") {
        container.addActionRowComponents((actionRow) =>
          actionRow.addComponents(
            new ButtonBuilder()
              .setCustomId(comp.id)
              .setLabel(comp.label)
              .setStyle(ButtonStyle[comp.style]),
          ),
        );
      }

      // Section
      else if (comp.type === "section") {
        const section = new SectionBuilder();

        if (comp.content) {
          section.addTextDisplayComponents(new TextDisplayBuilder().setContent(comp.content));
        }

        // Button
        if (comp.button) {
          section.setButtonAccessory(
            new ButtonBuilder()
              .setLabel(comp.button.label || "Click")
              .setCustomId(comp.button.customId || "btn_id")
              .setStyle(comp.button.style || ButtonStyle.Primary),
          );
        }

        container.addComponents(section);
      }
    }
  }

  return container;
}

function containerHelper() {
  return new ContainerBuilder()
    .addTextDisplayComponents((textDisplay) => textDisplay.setContent("## Container Info"))
    .addSeparatorComponents((separator) => separator)
    .addTextDisplayComponents(
      (textDisplay) =>
        textDisplay.setContent(
          "Untuk dapat membuat container, gunakan format seperti yang ada di bawah ini:",
        ),
      (textDisplay) =>
        textDisplay.setContent(
          "``hcontainer <Channel Id> <JSON Data>``\n" +
            '```{\n  "components": [\n    {\n      "type": ...\n    }\n  ]\n}```',
        ),
      (textDisplay) => textDisplay.setContent("**1. Text Display** " + "(kotak teks)"),
      (textDisplay) =>
        textDisplay.setContent('```{\n  "type": "text",\n  "content": "Isi text display"\n}```'),
      (textDisplay) => textDisplay.setContent("**2. Separator** " + "(pemisah)"),
      (textDisplay) =>
        textDisplay.setContent(
          '```{\n  "type": "separator",\n  "divider": true/false,\n  "size": "small/large"\n}```',
        ),
      (textDisplay) => textDisplay.setContent("**3. Button** " + "(tombol)"),
      (
        textDisplay, // Link style button belum bisa
      ) =>
        textDisplay.setContent(
          '```{\n  "type": "button",\n  "id": "custom_id",\n  "label": "Masukan label tombol",\n  "style": "Primary/Secondary/Success/Danger"\n}```',
        ),
    );
}

function containerSender(channelId) {
  return new ContainerBuilder()
    .addTextDisplayComponents((textDisplay) => textDisplay.setContent("## Container Info"))
    .addSeparatorComponents((separator) => separator)
    .addTextDisplayComponents((textDisplay) =>
      textDisplay.setContent(
        `Container yang akan dikirimkan ke <#${channelId}> akan seperti di atas, kirim sekarang?`,
      ),
    )
    .addActionRowComponents((row) =>
      row.addComponents(
        new ButtonBuilder()
          .setLabel("Send")
          .setStyle(ButtonStyle.Primary)
          .setCustomId("send_container"),
        new ButtonBuilder()
          .setLabel("Cancel")
          .setStyle(ButtonStyle.Danger)
          .setCustomId("cancel_container"),
      ),
    );
}

function containerSuccess() {
  return new ContainerBuilder()
    .addTextDisplayComponents((textDisplay) => textDisplay.setContent("## Container Info"))
    .addSeparatorComponents((separator) => separator)
    .addTextDisplayComponents((textDisplay) =>
      textDisplay.setContent(`Container berhasil dikirim`),
    );
}

function containerCancel() {
  return new ContainerBuilder()
    .addTextDisplayComponents((textDisplay) => textDisplay.setContent("## Container Info"))
    .addSeparatorComponents((separator) => separator)
    .addTextDisplayComponents((textDisplay) => textDisplay.setContent(`Container dibatalkan`));
}

function channelMissing(channelId) {
  return new ContainerBuilder()
    .addTextDisplayComponents((textDisplay) => textDisplay.setContent("## Container Info"))
    .addSeparatorComponents((separator) => separator)
    .addTextDisplayComponents((textDisplay) =>
      textDisplay.setContent(`Channel dengan id "${channelId}" tidak ditemukan`),
    );
}
