const User = require('./User')
const Task = require('./Task')
const dbConnection = require("./../db")

User.hasMany(Task)
Task.belongsTo(User)


module.exports = {dbConnection, User, Task};