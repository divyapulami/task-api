const express = require("express");
const router = express.Router();
const { Task } = require("../model");
const { Op } = require("sequelize");

//Get all the tasks
router.get("/", async (req, res) => {
  //Search and filter tasks (the where clause + Op)
  const { search, status, minPriority } = req.query; 
  const where = {};
  if (status) {
    where.status = status;
  }
  if (search) {
    where.title = { [Op.iLike]: `%${search}%` }; //iLike ignores cases means upper case and lower case.
  }

  if (minPriority) {
    where.priority = { [Op.gte]: Number(minPriority) };
  }
  console.log(where)
  const allTask = await Task.findAll({where});
  res.json(allTask);
});

// get task by id
router.get("/:id", async (req, res) => {
    // console.log(req.params)
  const taskId = Number(req.params.id);
  const found = await Task.findByPk(taskId);
  if (!found) {
    res.sendStatus(404).json({ error: "task not found" });
  }
  res.json(found);
});

function requireTitle(req, res, next){
    if (!req.body.title) {
        res.status(400).json({error: "Title is required."})
    }
    next();
}

router.post("/", requireTitle, async (req, res, next) => {
    try {
        const newTask = await Task.create(req.body);
        res.status(201).json(newTask);
    } catch (err) {
         if (err.name === "SequelizeValidationError") {
      return res.status(400).json({ error: err.errors[0].message });
    }
    next(err)
    }
});

router.patch("/:id", async (req, res) => {
  const found = await Task.findByPk(req.params.id);
  if (!found) {
    res.sendStatus(200).json();
  }
  const updatedTask = await found.update(req.body);
  res.json(updatedTask);
});

router.delete("/:id", async (req, res) => {
  const found = await Task.findByPk(req.params.id);
  if (!found) {
    res.sendStatus(204).json({ error: "Not Found" });
  }
  const deletedTask = await found.destroy();
  res.json(deletedTask);
});


module.exports = router;
