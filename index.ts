import { middleware } from "./middleware.ts";
import express  from "express";
import {prisma} from "./lib/prisma.ts"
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
app.get("/keepcodein-career/contact", middleware, (req, res) => {
  res.send({ Message: "This is keepcodein contact page" });
});
app.get("/contact", middleware, (req, res) => {
  res.send({ Message: "This is keepcodein contact page" });
});
// let users = [];

app.post("/user", async (req, res) => {
  
    const user = await prisma.user.create({
    data: {
      name: req.body.name,
      email: req.body.email,
    },
  });
  console.log("Created user:", user);
  res.status(201).json({
    message: "User created",
    user,
  });
});

// app.get("/users", (req, res) => {
//   res.json(users);
// });