const express = require("express");
const router = express.Router();
const { Task } = require("../model");
const task = require("../model/Task");

//Get all the tasks
router.get("/", async (req, res) => {
  const allTask = await Task.findAll();
  res.json(allTask);
});

// get task by id
router.get("/:id", async (req, res) => {
  const taskId = Number(req.params.id);
  const found = await Task.findByPk(taskId);
  if (!found) {
    res.sendStatus(404).json({error: "task not found"})
  }
  res.json(found);
});

router.post("/", async (req, res) => {
  const newTask = await Task.create(req.body);
  res.status(201).json(newTask);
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
    const found = await Task.findByPk(req.params.id)
    if(!found) {
        res.sendStatus(204).json({error:"Not Found"})
    }
    const deletedTask = await found.destroy()
    res.json(deletedTask)
})

module.exports = router;
