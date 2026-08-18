const { ContainerBuilder, MessageFlags } = require("discord.js");
const moment = require("moment-timezone");

module.exports = {
  name: "ping",
  category: "utility",

  async execute(client, message) {
    const user = message.author.id;
    const userName = message.author.tag;
    const userAvatar = message.author.displayAvatarURL({ dynamic: true, size: 512 });
    const now = moment.tz("Asia/Jakarta");

    let hour = now.hour();
    let minute = now.minute();
    let second = now.second();
    let day = "malam";

    if (hour) {
      if (hour >= 3) day = "pagi";
      if (hour >= 11) day = "siang";
      if (hour >= 15) day = "sore";
      if (hour >= 19) day = "malam";
    }
    if (hour < 10) hour = hour.toString().padStart(2, "0");
    if (minute < 10) minute = minute.toString().padStart(2, "0");
    if (second < 10) second = second.toString().padStart(2, "0");

    const reply = hour + ":" + minute + ":" + second;

    const msg = new ContainerBuilder()
      .addTextDisplayComponents((textDisplay) => textDisplay.setContent("## Pong!"))
      .addSeparatorComponents((separator) => separator)
      .addSectionComponents((section) =>
        section
          .addTextDisplayComponents(
            (textDisplay) => textDisplay.setContent("Selamat " + day + ` <@${user}>`),
            (textDisplay) => textDisplay.setContent(hour + ":" + minute + " WIB"),
          )
          .setThumbnailAccessory((thumbnail) => thumbnail.setURL(userAvatar)),
      );

    await message.reply({
      components: [msg],
      flags: MessageFlags.IsComponentsV2,
    });
    console.log(reply);
  },
};
