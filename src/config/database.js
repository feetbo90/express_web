require("dotenv").config();

const sslEnabled = process.env.DB_SSL === "true";

const common = {
  dialect: "postgres",
  logging: process.env.DB_LOGGING === "true" ? console.log : false,
  ...(sslEnabled && {
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized:
          process.env.DB_SSL_REJECT_UNAUTHORIZED !== "false",
      },
    },
  }),
};

const databaseConfig = process.env.DATABASE_URL
  ? {
      use_env_variable: "DATABASE_URL",
      ...common,
    }
  : {
      username: process.env.DB_USER || "postgres",
      password: process.env.DB_PASSWORD || "postgres",
      database: process.env.DB_NAME || "express_web",
      host: process.env.DB_HOST || "127.0.0.1",
      port: Number(process.env.DB_PORT || 5432),
      ...common,
    };

module.exports = {
  development: databaseConfig,
  test: databaseConfig,
  production: databaseConfig,
};
