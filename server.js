import { ok } from "assert";
import express, { json } from "express";
import fs from "fs";

const app = express();
app.use(express.json());

let users = JSON.parse(fs.readFileSync("data.json"));

// GET
app.get("/users", (req, res) => {
    if (users.length === 0) {
        return res.status(404).json({ message: "Nenhum usuário encontrado" });
    }

    res.json(users);

});

// POST
app.post("/users", (req, res) => {
    if (!req.body.name) {
        return res.status(400).json({ error: "Nome obrigatório" });
    }
    const user = { id: Date.now(), ...req.body };
    users.push(user);
    fs.writeFileSync("data.json", JSON.stringify(users, null, 2));
    res.status(201).json(user);
});

// PUT
app.put("/users/:id", (req, res) => {

    const id = Number(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ error: "ID inválido" });
    }
    const index = users.findIndex(u => u.id === id);
    if (index === -1) {
        return res.status(404).json({ error: "Usuário não encontrado" });
    }
    if (Object.keys(req.body).length === 0) {
        return res.status(400).json({ error: "Body não pode estar vazio" });
    }
    users[index] = { ...users[index], ...req.body };
    fs.writeFileSync("data.json", JSON.stringify(users, null, 2));
    return res.json(users[index]);
});


// DELETE
app.delete("/users/:id", (req, res) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ error: "ID inválido" });
    }
    const index = users.findIndex(u => u.id === id);
    if (index === -1) {
        return res.status(404).json({ error: "Usuário não encontrado" });
    }
    users.splice(index, 1);
    fs.writeFileSync("data.json", JSON.stringify(users, null, 2));
    return res.status(204).send();
});


app.listen(3000);
