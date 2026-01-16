const express = require("express");

const app = express();

let users = [
  { id: 1, name: "Amit", email: "amit@test.com" },
  { id: 2, name: "Riya", email: "riya@test.com" },
  { id: 3, name: "Hitanshu", email: "hitanshu2004@gmail.com" },
  { id: 4, name: "Mehta", email: "mehta2004@gmail.com" },
];

app.use(express.json());

app.listen(5500, () => {
  console.log("Server running on the PORT:5500");
});

app.get("/", (req, res) => {
  res.send("Hello! Server running.....");
});

app.get("/users", (req, res) => {
  res.status(200).json(users);
});

app.post("/users", (req, res) => {
  const newUser = req.body;

  users.push(newUser);

  res.status(201).json({
    message: "New user added",
    users,
  });
});

app.put("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);

  users = users.map((user) => {
    return user.id === id ? req.body : user;
  });

  res.json({
    message: "User updated",
    users,
  });
});

app.delete("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);

  users = users.filter((user) => {
    return user.id !== id;
  });

  res.json({
    message: "user deleted",
    users,
  });
});
