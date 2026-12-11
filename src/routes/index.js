'use strict';

const express = require('express');

const staticJson        = require('@utils/static-json.util');
const staticImage       = require('@utils/static-image.util');
const playerRoutes      = require('./player.routes');
const storeRoutes       = require('./store.routes');
const inventoryRoutes   = require('./inventory.routes');
const immortalRoutes    = require('./Immortal.routes');
const gameRoutes        = require('./game.routes');
const matchmakingRoutes = require('./matchmaking.routes');
const gachaRoutes       = require('./gacha.routes');
const miscRoutes        = require('./misc.routes');
const logapiRoutes      = require('./logapi.routes');
const misc              = require('@controllers/misc.controller');
const config            = require('@config/index');

const router = express.Router();
const P = config.routes.apiPrefix;            // "/hshs"  (was "/live" in Online)

router.get('/', staticImage.serve('mainmenu_banner'));
router.use(`${P}/player`,       playerRoutes);
router.use(`${P}/player`,       inventoryRoutes);
router.use(P,              gameRoutes);
router.use(P,              matchmakingRoutes);
router.use(P,              storeRoutes);
router.use(P,              immortalRoutes);
router.use(`${P}/lootboxgo`,    gachaRoutes);
router.use(P,              miscRoutes);
router.use(`${P}/v1`,         logapiRoutes);

router.use(`${P}/immortal/get`,            staticJson.serve('static/player/immortal.json'));
router.use(`${P}/player/curserelic/get`,   staticJson.serve('static/player/curserelic.json'));

const LOOT_BOX_FILE_MAP = Object.freeze({
  Default_Gacha: 'static/pots/greedy.json',
  Bullet_Gacha:  'static/pots/bullet.json',
});

router.get(`${P}/lootboxgo/api/items`, (req, res) => {
  const file = LOOT_BOX_FILE_MAP[req.query.loot_box_short_code];
  if (!file) {
    return res.status(404).json({ error: 'Loot box not found' });
  }
  return staticJson.serve(file)(req, res);
});

module.exports = router;
