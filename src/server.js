const app = require("./app");
const { sequelize } = require("./models");

const PORT = process.env.PORT || 4000;

const startServer = async () => {
  try {
    await sequelize.authenticate();

    if (process.env.DB_SYNC === "true") {
      await sequelize.sync();
    }

    app.listen(PORT, () => {
      console.log(`API running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Gagal terhubung ke PostgreSQL:", error.message);
    process.exitCode = 1;
  }
};

startServer();
