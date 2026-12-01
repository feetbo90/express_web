require("dotenv").config();

const { Sequelize } = require("sequelize");

const sslEnabled = process.env.DB_SSL === "true";

const options = {
  dialect: "postgres",
  logging: process.env.DB_LOGGING === "true" ? console.log : false,
  pool: {
    max: Number(process.env.DB_POOL_MAX || 5),
    min: Number(process.env.DB_POOL_MIN || 0),
    acquire: Number(process.env.DB_POOL_ACQUIRE || 30000),
    idle: Number(process.env.DB_POOL_IDLE || 10000),
  },
};

if (sslEnabled) {
  options.dialectOptions = {
    ssl: {
      require: true,
      rejectUnauthorized:
        process.env.DB_SSL_REJECT_UNAUTHORIZED !== "false",
    },
  };
}

const sequelize = process.env.DATABASE_URL
  ? new Sequelize(process.env.DATABASE_URL, options)
  : new Sequelize(
      process.env.DB_NAME || "express_web",
      process.env.DB_USER || "postgres",
      process.env.DB_PASSWORD || "postgres",
      {
        ...options,
        host: process.env.DB_HOST || "127.0.0.1",
        port: Number(process.env.DB_PORT || 5432),
      },
    );

module.exports = sequelize;
