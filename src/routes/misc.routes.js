'use strict';

const router = require('express').Router();
const misc = require('@controllers/misc.controller');
const { verifySession } = require('@middleware/auth.middleware');

router.post('/treasure/api/progress/get', verifySession, misc.getTreasureProgress);
router.post('/player/playerstat/get',     verifySession, misc.getPlayerStat);
router.post('/store/ghostmarket/list',    misc.getGhostMarket);
router.post('/bonus/api/get_bonus_data',  misc.getBonusData);
router.post('/mailbox/get',               verifySession, misc.getMailbox);
router.all('/gacha/static/api/banner',    misc.getGachaBanner);   // GET or POST
router.post('/ogilvy/genqr',              verifySession, misc.genQr);
router.post('/exprk/api/table',           misc.getExpRankTable);

router.get('/banner/:key',                misc.getBannerImage);

module.exports = router;
