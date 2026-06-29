// ==============================
// IMPORTS
// ==============================
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

// Import du modèle User
const User = require("./models/User");

// ==============================
// APP INIT
// ==============================
const app = express();

// Middleware pour JSON
app.use(express.json());

// ==============================
// CONNEXION MONGODB
// ==============================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connecté"))
  .catch((err) => console.log(err));

// ==============================
// ROUTES REST API
// ==============================

/**
 * GET - récupérer tous les utilisateurs
 */
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * POST - créer un nouvel utilisateur
 */
app.post("/users", async (req, res) => {
  try {
    const newUser = new User(req.body);
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * PUT - modifier un utilisateur par ID
 */
app.put("/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * DELETE - supprimer un utilisateur par ID
 */
app.delete("/users/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    res.json({ message: "Utilisateur supprimé", deletedUser });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ==============================
// DÉMARRER SERVEUR
// ==============================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Serveur lancé sur le port ${PORT}`);
});