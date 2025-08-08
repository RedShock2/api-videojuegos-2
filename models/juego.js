const mongoose = require('mongoose');

const JuegoSchema = new mongoose.Schema({
  titulo: { type: String, required: true, trim: true },
  genero: { type: String, required: true, trim: true },
  plataforma: { type: String, required: true, trim: true }, // PC, PS5, Switch, etc.
  precio: { type: Number, required: true, min: 0 },
  stock: { type: Number, required: true, min: 0, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Juego', JuegoSchema);
