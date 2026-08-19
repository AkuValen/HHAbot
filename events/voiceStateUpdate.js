module.exports = {
  name: "voiceStateUpdate",

  async execute(client, oldState, newState) {
    const createVoiceChannelId = client.config.createVoiceChannelId;

    if (newState.channelId === createVoiceChannelId) {
      await createVoiceChannel(client, newState);
    }

    const protectedVoiceChannelIds = client.config.protectedVoiceChannelIds;

    if (!oldState.channelId) return;
    if (protectedVoiceChannelIds.includes(oldState.channelId)) return;

    if (oldState.channelId !== createVoiceChannelId) {
      const oldVoiceChannel = oldState.channel;
      const members = oldVoiceChannel.members.filter((member) => !member.user.bot);

      if (members.size === 0) await deleteVoiceChannel(client, oldVoiceChannel);
    }
  },
};

async function createVoiceChannel(client, newState) {
  const member = newState.member;
  const guild = newState.guild;
  const parentCategoryid = newState.channel.parentId;

  try {
    const newVoiceChannel = await guild.channels.create({
      name: `🔊╎${newState.member.displayName}`,
      type: 2,
      parent: parentCategoryid,

      permissionOverwrites: [
        {
          id: guild.roles.everyone,
          deny: ["Connect"],
        },
        {
          id: member.id,
          allow: ["ViewChannel", "Connect"],
        },
        {
          id: client.user.id,
          allow: ["ViewChannel", "ManageChannels", "Connect", "SendMessages"],
        },
      ],
    });

    const createdChannels = client.createdChannels;
    await createdChannels.set(newVoiceChannel.id, member.id);

    await member.voice.setChannel(newVoiceChannel);
  } catch (error) {
    const voiceChannel = newState.channel;

    await voiceChannel.send({
      content: "Kerusakan terjadi ketika membangun voice channel!",
      ephemeral: true,
    });

    console.error("Gagal membuat voice channel:\n", error);
  }
}

async function deleteVoiceChannel(client, oldVoiceChannel) {
  const createdChannel = client.createdChannels;

  try {
    await createdChannel.delete(oldVoiceChannel.id);

    await oldVoiceChannel.delete();
  } catch (error) {
    console.error("Gagal menghapus voice channel:\n", error);
  }
}
