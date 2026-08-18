module.exports = {
  name: "voice",
  category: "voice",

  async execute(client, message, args) {
    const voiceChannel = message.member.voice.channel;

    if (!voiceChannel) {
      await message.reply(
        "Kamu tidak sedang berada di dalam voice channel untuk menggunakan command ini!",
      );

      return;
    }

    const protectedVoiceChannel = client.protectedVoiceChannel;

    if (protectedVoiceChannel.includes(voiceChannel.id)) {
      await message.reply("Maaf, voice yang kamu tempati tidak bisa dimodifikasi!");

      return;
    }

    const channelId = message.member.voice.channel.id;
    const channelOwner = client.createdChannels.get(channelId);

    if (message.author.id !== channelOwner) {
      await message.reply("Voice yang kamu tempati bukanlah milik kamu!");

      return;
    }

    const subCommand = args.shift().toLowerCase();

    if (subCommand === "open") {
      await openVoice(message);
    }
    if (subCommand === "lock") {
      await lockVoice(message);
    }
    if (subCommand === "hide") {
      await hideVoice(message);
    }
    if (subCommand === "show") {
      await showVoice(message);
    }
  },
};

async function openVoice(message) {
  const targets = message.mentions.members;
  const voiceChannel = message.member.voice.channel;

  if (targets.size === 0) {
    await message.reply("Tidak ada member yang di tag");

    return;
  }
  if (targets.has(message.author.id)) {
    await message.reply("Kamu tidak dapat mengubah ijin milik kamu!");

    return;
  }

  for (const [key, t] of targets) {
    await voiceChannel.permissionOverwrites.edit(t, {
      Connect: true,
      ViewChannel: true,
    });
  }

  await message.reply("Ijin voice telah diberikan!");
}

async function lockVoice(message) {
  const targets = message.mentions.members;
  const voiceChannel = message.member.voice.channel;

  if (targets.size === 0) {
    await message.reply("Tidak ada member yang di tag");

    return;
  }
  if (targets.has(message.author.id)) {
    await message.reply("Kamu tidak dapat mengubah ijin milik kamu!");

    return;
  }

  for (const [id, t] of targets) {
    await voiceChannel.permissionOverwrites.delete(t);
  }

  await message.reply("Ijin voice telah dicabutkan!");
}

async function hideVoice(message) {
  const everyone = message.guild.roles.everyone;
  const voiceChannel = message.member.voice.channel;

  await voiceChannel.permissionOverwrites.edit(everyone, {
    ViewChannel: false,
  });

  await message.reply("Voice telah disembunyikan!");
}

async function showVoice(message) {
  const everyone = message.guild.roles.everyone;
  const voiceChannel = message.member.voice.channel;

  await voiceChannel.permissionOverwrites.edit(everyone, {
    ViewChannel: true,
  });

  await message.reply("Voice telah ditampilkan!");
}
