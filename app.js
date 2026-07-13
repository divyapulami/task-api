const express = require("express");
const app = express();
require('dotenv').config()
const { dbConnection } = require("./model")
const taskRouter = require("./routes/tasks")
const userRouter = require("./routes/user")
const cors = require('cors')


function logger(req, res, next) {
    console.log(`${req.method} ${req.url}`);
    next();
}

app.use(express.json())
app.use(logger)
app.use('/api/tasks', taskRouter); 
app.use('/api/users', userRouter);
app.use(cors())

const PORT = process.env.LOCALPORT || 3000;

app.get('/', (req, res) => {
    res.redirect("/api/tasks");
});

// app.get('/health', (req, res) => {
//     res.json({status:"ok"})
// })

// 404 catch-all: no route above matched. No path, runs after all routes.
app.use((req, res) => {
    res.status(404).json({error:"No routes are matched"})
})

// Error-handling middleware: FOUR params, and it lives LAST
app.use((err, req, res, next) => {
    console.log(err)
    res.status(500).json({error: "Something went wrong."})
});

dbConnection.sync() 
.then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
})