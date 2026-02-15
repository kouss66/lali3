const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
let interventions = [
  { id: 1, title: "Fix printer", technician: "Ali", status: "To Do" },
  { id: 2, title: "Install Windows", technician: "Sami", status: "In Progress" },
  { id: 3, title: "Network issue", technician: "Mouna", status: "Done" }
];

let nextId = 4;
app.post("/interventions", (req, res) => {
  const { title, technician } = req.body;
  const newIntervention = {
    id: nextId++,
    title,
    technician,
    status: "To Do"
  };
  interventions.push(newIntervention);
  res.json(newIntervention);
});
app.get("/interventions", (req, res) => {
  res.json(interventions);
});


app.get("/interventions/technician/:name", (req, res) => {
  const tech = req.params.name;
  const assigned = interventions.filter(i => i.technician === tech);
  res.json(assigned);
});

app.put("/interventions/:id/status", (req, res) => {
  const id = parseInt(req.params.id);
  const { status } = req.body;

  const intervention = interventions.find(i => i.id === id);
  if (!intervention) return res.status(404).send("Not found");

  intervention.status = status;
  res.json(intervention);
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));