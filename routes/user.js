const { User } = require("../model");
const express = require("express");
const router = express.Router();

router.get("/", async (req, res) => {
  const allQueries = req.query; // object that has all the queries including the property name we are looking for in this case it's email.
  console.log(allQueries);
  // check for email passed in query
  if (allQueries.email) {
    // if there is an email we find the user and send it.
    const user = await User.findOne({
      where: { email: req.query.email },
      attributes: { exclude: ["password"] },
    });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user).send();
  } else {
    // else we find all user and send them.
    const allUsers = await User.findAll({
      attributes: { exclude: ["password"] },
    });
    if (!allUsers) {
      return res.status(404).json({ error: "Users not found" });
    }
    res.json(allUsers).send();
  }
});

// router.get("/", async(req, res) => {
//     const
// })

module.exports = router;
