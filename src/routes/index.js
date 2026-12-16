const express = require('express');

const staticJson = require('@utils/static-json.util');

const playerRoutes = require('./player.routes');
const storeRoutes = require('./store.routes');
const inventoryRoutes = require('./inventory.routes');
const immortalRoutes = require('./Immortal.routes');
const gameRoutes = require('./game.routes');
const gachaRoutes = require('./gacha.routes');

const router = express.Router();

const LOOT_BOX_FILE_MAP = {
  Default_Gacha: 'static/pots/greedy.json',
  Bullet_Gacha: 'static/pots/bullet.json',
};

router.use('/hshs/player', playerRoutes);
router.use('/hshs/player', inventoryRoutes);
router.use('/hshs', gameRoutes);
router.use('/hshs', storeRoutes);
router.use('/hshs', immortalRoutes);
router.use('/hshs/lootboxgo', gachaRoutes);

router.use('/hshs/immortal/get', staticJson.serve('static/player/immortal.json'));
router.use('/hshs/player/curserelic/get', staticJson.serve('static/player/curserelic.json'));

router.get('/hshs/lootboxgo/api/items', (req, res) => {
  const file = LOOT_BOX_FILE_MAP[req.query.loot_box_short_code];
  if (!file) {
    return res.status(404).json({ error: 'Loot box not found' });
  }
  return staticJson.serve(file)(req, res);
});

module.exports = router;
