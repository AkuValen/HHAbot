module.exports = {
  name: "mlbb",
  customId: "get_mlbb",

  async execute(client, interaction) {
    const roleId = "1525425853398515732";
    const role = interaction.guild.roles.cache.get(roleId);

    const member = interaction.member;

    if (!role) {
      console.log("[!] Role rusak!", this.customId);

      return interaction.reply({
        content: `Mengalami kerusakan pada role!`,
        ephemeral: true,
      });
    }

    if (member.roles.cache.has(roleId)) {
      return interaction.reply({
        content: `Kamu sudah memiliki role ${this.name}!`,
        ephemeral: true,
      });
    }

    await member.roles.add(role);

    await interaction.reply({
      content: `Kamu telah mendapatkan role ${this.name}!`,
      ephemeral: true,
    });
  },
};
