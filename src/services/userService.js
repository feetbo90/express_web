const { User, Task } = require("../models");
exports.create = async ({ name, email, passwordHash }) => {
 return User.create({ name, email, passwordHash });
};
exports.list = async () => User.findAll({ attributes: ["id", "name", "email", "createdAt"] });
exports.findById = async (id) =>
 User.findByPk(id, { attributes: ["id", "name", "email", "createdAt"] });
exports.tasksByUser = async (id) =>
 Task.findAll({ where: { userId: id }, order: [["createdAt", "DESC"]] });
