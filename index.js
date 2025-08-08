const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// --- RUTAS ---
const userRoutes = require('./routes/user.routes');
app.use('/api/usuarios', userRoutes);

const gameRoutes = require('./routes/game.routes');
app.use('/api/juegos', gameRoutes);

const extRoutes = require('./routes/ext.routes');
app.use('/api/externa', extRoutes);

// RUTA DE PRUEBA DEL MOUNT
app.get('/api/usuarios/ping', (req, res) => res.json({ ok: true }));

// Home
app.get('/', (req, res) => {
  res.send('✅ API Videojuegos funcionando');
});

// --- DB & SERVER ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Conectado a MongoDB');
    app.listen(process.env.PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${process.env.PORT}`);
    });
  })
  .catch((err) => console.error('❌ Error al conectar con MongoDB:', err));
