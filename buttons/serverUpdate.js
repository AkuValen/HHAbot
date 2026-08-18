module.exports = {
  customId: "get_server_update_role",

  async execute(client, interaction) {
    const roleId = "1524104307023286404";
    const role = interaction.guild.roles.cache.get(roleId);

    const member = interaction.member;

    if (!role) {
      console.log("[!] Role rusak!");

      return interaction.reply({
        content: `Mengalami kerusakan pada role!`,
        ephemeral: ``,
      });
    }

    if (member.roles.cache.has(roleId)) {
      return interaction.reply({
        content: `Kamu sudah memiliki role ini!`,
        ephemeral: true,
      });
    }

    await member.roles.add(role);

    await interaction.reply({
      content: `Kamu telah mendapatkan role server update!`,
      ephemeral: true,
    });
  },
};
