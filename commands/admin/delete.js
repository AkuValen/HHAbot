module.exports = {
  name: "delete",
  category: "admin",

  async execute(client, message, args) {
    const targetType = args.shift().toLowerCase();

    if (targetType === `channel`) {
      return deleteCh(message.channel);
    }
    if (targetType === `message`) {
      return deleteMsg(message);
    }

    message.reply({ content: `Tidak ada tipe delete: ${targetType}`, ephemeral: true });
  },
};

function deleteCh(channel) {
  channel.delete();
}

async function deleteMsg(message) {
  let fetchMsg;

  do {
    fetchMsg = await message.channel.messages.fetch({ limit: 100 });

    for (const [id, msg] of fetchMsg) {
      await msg.delete().catch(() => {});
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
  } while (fetchMsg.size > 0);
}
