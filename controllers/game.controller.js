const Juego = require('../models/juego');

exports.create = async (req, res) => {
  try {
    const juego = await Juego.create(req.body);
    res.status(201).json(juego);
  } catch (e) {
    res.status(400).json({ msg: 'Error al crear juego', error: e.message });
  }
};

exports.list = async (req, res) => {
  try {
    const { q, genero, plataforma } = req.query;
    const where = {};
    if (genero) where.genero = genero;
    if (plataforma) where.plataforma = plataforma;
    if (q) where.titulo = { $regex: q, $options: 'i' };

    const juegos = await Juego.find(where).sort({ createdAt: -1 });
    res.json(juegos);
  } catch (e) {
    res.status(500).json({ msg: 'Error al listar', error: e.message });
  }
};

exports.get = async (req, res) => {
  try {
    const juego = await Juego.findById(req.params.id);
    if (!juego) return res.status(404).json({ msg: 'No encontrado' });
    res.json(juego);
  } catch (e) {
    res.status(400).json({ msg: 'ID inválido', error: e.message });
  }
};

exports.update = async (req, res) => {
  try {
    const juego = await Juego.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!juego) return res.status(404).json({ msg: 'No encontrado' });
    res.json(juego);
  } catch (e) {
    res.status(400).json({ msg: 'Error al actualizar', error: e.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const del = await Juego.findByIdAndDelete(req.params.id);
    if (!del) return res.status(404).json({ msg: 'No encontrado' });
    res.json({ msg: 'Eliminado' });
  } catch (e) {
    res.status(400).json({ msg: 'Error al eliminar', error: e.message });
  }
};
