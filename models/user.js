// ==============================
// USER MODEL (Mongoose Schema)
// ==============================

const mongoose = require("mongoose");

// Définition du schéma User
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  age: Number,
  email: {
    type: String,
    required: true,
    unique: true,
  },
});

// Export du modèle
module.exports = mongoose.model("User", userSchema);