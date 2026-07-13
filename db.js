const { Sequelize } = require("sequelize");
const dbConnection = new Sequelize("postgres://localhost:5432/task_api", {
//   logging: false,
ssl: true
});

module.exports = dbConnection;
