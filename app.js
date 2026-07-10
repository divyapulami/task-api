const express = require("express");
const app = express();
const { dbConnection } = require("./model")
const taskRouter = require("./routes/tasks")

const userRouter = require("./routes/user")
app.use(express.json())
app.use('/api/tasks', taskRouter); 
app.use('/api/users', userRouter);
const PORT = 3000;

app.get('/', (req, res) => {
    res.redirect("/api/tasks");
});

// app.get('/health', (req, res) => {
//     res.json({status:"ok"})
// })


dbConnection.sync() 
.then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
})