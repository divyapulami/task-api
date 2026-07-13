const { Sequelize } = require("sequelize");
const dbConnection = new Sequelize(process.env.DATABASE_URL, {
//   logging: false,
ssl: true
});

module.exports = dbConnection;
