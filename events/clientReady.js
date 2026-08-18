const { styleText } = require("node:util");

module.exports = {
  name: "clientReady",
  once: true,

  execute(client) {
    console.log(styleText([`green`], `[#]`) + ` ${client.user.username} telah aktif!`);
  },
};
