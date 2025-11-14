const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const dataFile = "../data.json"; 

app.post("/apply", (req, res) => {
  const newApplication = req.body;

  let data = JSON.parse(fs.readFileSync(dataFile, "utf8"));
  data.applications.push(newApplication);

  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));

  res.json({ message: "Application submitted successfully!" });
});

app.get("/applications", (req, res) => {
  const data = JSON.parse(fs.readFileSync(dataFile, "utf8"));
  res.json(data.applications);
});

app.put("/applications/:id", (req, res) => {
  const id = req.params.id;
  const updatedApp = req.body;

  let data = JSON.parse(fs.readFileSync(dataFile, "utf8"));
  data.applications[id] = updatedApp;

  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));

  res.json({ message: "Application updated successfully!" });
});

app.delete("/applications/:id", (req, res) => {
  const id = req.params.id;

  let data = JSON.parse(fs.readFileSync(dataFile, "utf8"));
  data.applications.splice(id, 1);

  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));

  res.json({ message: "Application deleted successfully!" });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
