const router = require('express').Router();
const fetch = require('node-fetch');

// Buscar juegos por título
router.get('/cheapshark/search', async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.status(400).json({ msg: 'Falta q' });
    const r = await fetch(`https://www.cheapshark.com/api/1.0/games?title=${encodeURIComponent(q)}&limit=10`);
    const data = await r.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ msg: 'Error CheapShark', error: e.message });
  }
});

// Detalle/ofertas por gameID
router.get('/cheapshark/deals', async (req, res) => {
  try {
    const { id } = req.query; // gameID de la búsqueda anterior
    if (!id) return res.status(400).json({ msg: 'Falta id' });
    const r = await fetch(`https://www.cheapshark.com/api/1.0/deals?gameID=${encodeURIComponent(id)}`);
    const data = await r.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ msg: 'Error CheapShark', error: e.message });
  }
});

module.exports = router;
