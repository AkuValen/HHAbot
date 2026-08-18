module.exports = {
  name: "interactionCreate",

  async execute(client, interaction) {
    if (!interaction.isButton()) return;

    const button = client.buttons.get(interaction.customId);

    if (button) {
      await button.execute(client, interaction);
    }
  },
};
