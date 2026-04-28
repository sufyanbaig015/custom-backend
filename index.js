const { middleware } = require("./middleware.js");
const express = require("express");
const app = express();
app.listen(8080, () => {
  console.log("app is listening at port 8080");
});

app.get("/", middleware, (req, res) => {
  res.send("Welcome");
});

app.get("/Sufyan", middleware, (req, res) => {
  res.send({ Message: "My name is sufyan" });
});

app.get("/keepcodein-career", middleware, (req, res) => {
  res.send({ Message: "This is keepcodein career page" });
});


let users = [];

app.post("/users", (req, res) => {
  const user = req.body;
  users.push(user);
  res.status(201).json({
    message: "User created",
    user,
  });
});

app.get("/users", (req, res) => {
  res.json(users);
});