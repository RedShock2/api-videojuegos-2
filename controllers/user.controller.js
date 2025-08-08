// controllers/user.controller.js
const jwt = require('jsonwebtoken');
const Usuario = require('../models/usuario');

function crearToken(usuario) {
  return jwt.sign(
    { uid: usuario._id, rol: usuario.rol, email: usuario.email },
    process.env.JWT_SECRET,
    { expiresIn: '2h' }
  );
}

exports.register = async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;
    if (!nombre || !email || !password) {
      return res.status(400).json({ msg: 'nombre, email y password son obligatorios' });
    }
    const existe = await Usuario.findOne({ email });
    if (existe) return res.status(409).json({ msg: 'El email ya está registrado' });

    const user = new Usuario({ nombre, email, password, rol });
    await user.save();

    const token = crearToken(user);
    const { password: _, ...safe } = user.toObject();
    res.status(201).json({ user: safe, token });
  } catch (err) {
    res.status(500).json({ msg: 'Error en registro', error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await Usuario.findOne({ email });
    if (!user) return res.status(401).json({ msg: 'Credenciales inválidas' });

    const ok = await user.compararPassword(password);
    if (!ok) return res.status(401).json({ msg: 'Credenciales inválidas' });

    const token = crearToken(user);
    const { password: _, ...safe } = user.toObject();
    res.json({ user: safe, token });
  } catch (err) {
    res.status(500).json({ msg: 'Error en login', error: err.message });
  }
};

exports.me = async (req, res) => {
  try {
    const user = await Usuario.findById(req.user.uid).select('-password');
    res.json({ user });
  } catch (err) {
    res.status(500).json({ msg: 'Error obteniendo perfil', error: err.message });
  }
};
