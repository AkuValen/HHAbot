const { Client, Collection, GatewayIntentBits } = require("discord.js");

const fs = require("fs");
const path = require("node:path");

const config = require("./config.js");
require("dotenv").config();

const { styleText } = require("node:util");

module.exports = class hhaClient extends Client {
  constructor() {
    super({
      intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildVoiceStates,
      ],
    });

    this.currentEnv = process.env.NODE_ENV || "development";
    this.token = this.currentEnv === "production" ? process.env.TOKEN : process.env.TOKEN_DEV;

    this.config = config;
    // console.log(this.config);

    this.prefixCommands = new Collection();
    this.commandsHelper = new Collection();
    this.createdChannels = new Collection();
    this.buttons = new Collection();
  }

  loadPrefixCommands() {
    console.log(logStatus("work", "Memuat semua command prefix.."));

    const commandsPath = path.join(__dirname, "commands");

    for (const f of fs.readdirSync(commandsPath)) {
      const folderPath = path.join(commandsPath, f);
      const commandFiles = fs.readdirSync(folderPath).filter((file) => file.endsWith(".js"));

      for (const c of commandFiles) {
        const commandPath = path.join(folderPath, c);
        const command = require(commandPath);

        if (!command.name) {
          console.log(logStatus("error", "Tidak ada nama pada command ini: ", c));
          continue;
        }
        if (!command.category) {
          console.log(logStatus("error", "Tidak ada kategori pada command ini: ", c));
          continue;
        }
        if (!command.execute) {
          console.log(logStatus("error", "Tidak ada fungsi execute pada command ini: ", c));
          continue;
        }

        this.prefixCommands.set(command.name, command);
      }
    }

    console.log(
      logStatus(
        "success",
        "Semua command prefix telah dipersiapkan, total command prefix: ",
        this.prefixCommands.size,
      ),
    );
  }

  loadButtons() {
    console.log(logStatus("work", "Memuat semua interaksi button.."));

    const buttonsPath = path.join(__dirname, "buttons");
    const buttonFiles = fs.readdirSync(buttonsPath).filter((file) => file.endsWith(".js"));

    for (const b of buttonFiles) {
      const buttonPath = path.join(buttonsPath, b);
      const button = require(buttonPath);

      if (!button.customId) {
        console.log(logStatus("error", "Tidak ada custom id pada interaksi button ini: ", b));
        continue;
      }
      if (!button.execute) {
        console.log(logStatus("error", "Tidak ada fungsi execute pada interaksi button ini: ", b));
        continue;
      }

      this.buttons.set(button.customId, button);
    }

    console.log(
      logStatus(
        "success",
        "Semua interaksi button telah dipersiapkan, total button: ",
        this.buttons.size,
      ),
    );
  }

  loadCommandsHelper() {
    console.log(logStatus("work", "Memuat commands helper yang tersedia"));

    const helperFolderPath = path.join(__dirname, "helper");

    for (const category of fs.readdirSync(helperFolderPath)) {
      const categoryPath = path.join(helperFolderPath, category);
      const helperFiles = fs.readdirSync(categoryPath).filter((file) => file.endsWith(".js"));

      for (const h of helperFiles) {
        const helperPath = path.join(categoryPath, h);
        const helper = require(helperPath);

        if (!helper.name) {
          console.log(logStatus("error", "Tidak ada nama pada commands helper ini: ", h));
          continue;
        }
        if (!helper.category) {
          console.log(logStatus("error", "Tidak ada kategori pada commands helper ini: ", h));
          continue;
        }
        if (!helper.execute) {
          console.log(logStatus("error", "Tidak ada fungsi execute pada commands helper ini: ", h));
          continue;
        }

        this.commandsHelper.set(helper.name, helper);
      }
    }

    console.log(
      logStatus(
        "success",
        "Semua commands helper telah dipersiapkan, total commands helper: ",
        this.commandsHelper.size,
      ),
    );
  }

  loadEvents() {
    console.log(logStatus("work", "Mengaktifkan semua event client yang tersedia"));

    const foldersPath = path.join(__dirname, "events");
    const eventFiles = fs.readdirSync(foldersPath).filter((file) => file.endsWith(".js"));

    for (const file of eventFiles) {
      const eventPath = path.join(foldersPath, file);
      const event = require(eventPath);

      if (event.once) {
        this.once(event.name, (...args) => event.execute(this, ...args));
      } else {
        this.on(event.name, (...args) => event.execute(this, ...args));
      }
    }

    console.log(
      logStatus("success", "Semua event telah diaktifkan, total event: ", eventFiles.length),
    );
  }

  async start() {
    this.loadPrefixCommands();
    this.loadCommandsHelper();
    this.loadButtons();
    this.loadEvents();
    await this.login(this.token);
  }
};

/**
 * @param {string} status - Status proses ('work' | 'success' | 'error')
 * @param {string} message - Teks utama yang akan ditampilkan di terminal
 * @param {any} [details] - (opsional) Detail untuk alamat file atau jumlah file
 * @returns {string} Menghasilkan teks yang siap kirim ke terminal
 */
function logStatus(status, message, details) {
  if (details !== undefined) {
    message += styleText([`dim`], `(${details})`);
  }

  switch (status) {
    case "work":
      return styleText([`yellow`], `[?] `) + message;
    case "success":
      return styleText([`green`], `[#] `) + message;
    case "error":
      return styleText([`red`], `[!] `) + message;
  }
}
