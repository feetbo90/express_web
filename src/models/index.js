const { DataTypes, Sequelize } = require("sequelize");
const sequelize = require("../db");

const User = require("./user")(sequelize, DataTypes);
const Task = require("./task")(sequelize, DataTypes);

const models = { User, Task };

Object.values(models).forEach((model) => {
  if (typeof model.associate === "function") {
    model.associate(models);
  }
});

module.exports = {
  sequelize,
  Sequelize,
  ...models,
};
