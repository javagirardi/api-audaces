import express, { json } from "express";
import fs from "fs";

const app = express();
app.use(express.json());

let users = JSON.parse(fs.readFileSync("data.json"));

// GET
app.get("/users", (req, res) => {
    res.json(users);
});

// POST
app.post("/users", (req, res) => {
    const user = { id: Date.now(), ...req.body };
    users.push(user);
    fs.writeFileSync("data.json", JSON.stringify(users, null, 2));
    res.status(201).json(user);
});

// PUT
app.put("/users/:id", (req, res) => {
    const index = users.findIndex(u => u.id == req.params.id);
    users[index] = { ...users[index], ...req.body };

    fs.writeFileSync("data.json", JSON.stringify(users, null, 2));
    res.json(users[index]);
});

// DELETE
app.delete("/users/:id", (req, res) => {
    users = users.filter(u => u.id != req.params.id);
    fs.writeFileSync("data.json", JSON.stringify(users, null, 2));
    res.sendStatus(204);
});

app.listen(3000);
