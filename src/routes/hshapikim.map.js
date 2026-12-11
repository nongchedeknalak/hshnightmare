'use strict';

/**
 * Obfuscated endpoint table (original Survive path  ->  redirected path).
 *
 * The game client's redirector rewrites e.g. "/hshs/player/authen" into
 * `${redirectServer}/hshapikim/v2/identity/handshake`. This module makes the server accept
 * those redirected paths by rewriting them back to the real route before routing, so each
 * handler exists only once and BOTH spellings work.
 *
 * Paths are relative to API_PREFIX (default "/hshs"): "/player/authen" == "/hshs/player/authen".
 */

const ENTRIES = Object.freeze([
  ['/player/authen',                    '/hshapikim/v2/identity/handshake'],
  ['/player/inventory/getAll',          '/hshapikim/v2/loadout/fetch'],
  ['/player/characterslot/get',         '/hshapikim/v2/loadout/roles/read'],
  ['/player/characterslot/edit',        '/hshapikim/v2/loadout/roles/write'],
  ['/player/sticker/edit',              '/hshapikim/v2/loadout/emblem/write'],
  ['/player/profile/edit',              '/hshapikim/v2/profile/patch'],
  ['/player/playerstat/get',            '/hshapikim/v2/profile/stats'],
  ['/player/getban',                    '/hshapikim/v2/profile/standing'],
  ['/mailbox/get',                      '/hshapikim/v2/inbox/read'],
  ['/player/gameplay/checkversion',     '/hshapikim/v2/build/verify'],
  ['/player/gameplay/endgameresult',    '/hshapikim/v2/build/result'],
  ['/player/curserelic/get',            '/hshapikim/v2/relic/read'],
  ['/immortal/player/get',              '/hshapikim/v2/undying/read'],
  ['/immortal/player/getmatch',         '/hshapikim/v2/undying/matchup'],
  ['/immortal/get',                     '/hshapikim/v2/undying/catalog'],
  ['/productlisting/list',              '/hshapikim/v2/market/listings'],
  ['/store/list',                       '/hshapikim/v2/market/shelves'],
  ['/store/productlisting/list/tag',    '/hshapikim/v2/market/tagged'],
  ['/store/ghostmarket/list',           '/hshapikim/v2/market/phantom'],
  ['/item/listall',                     '/hshapikim/v2/market/items'],
  ['/bonus/api/get_bonus_data',         '/hshapikim/v2/reward/bonus'],
  ['/gacha/static/api/banner',          '/hshapikim/v2/reward/banner'],
  ['/treasure/api/progress/get',        '/hshapikim/v2/reward/treasure'],
  ['/v1/check/serverdetect',            '/hshapikim/v1/telemetry/ping'],
  ['/v1/add/matchlog',                  '/hshapikim/v1/telemetry/match'],
  ['/v1/add/ingame',                    '/hshapikim/v1/telemetry/session'],
  ['/v1/add/errorlog',                  '/hshapikim/v1/telemetry/crash'],
  ['/v1/check/penalty',                 '/hshapikim/v1/telemetry/audit'],
]);

function build(apiPrefix) {
  const forward = new Map();   // "/hshs/player/authen" -> "/hshapikim/v2/identity/handshake"
  const reverse = new Map();   // "/hshapikim/v2/identity/handshake" -> "/hshs/player/authen"
  for (const [original, redirected] of ENTRIES) {
    forward.set(apiPrefix + original, redirected);
    reverse.set(redirected, apiPrefix + original);
  }
  return { forward, reverse };
}

/** Express middleware: put it BEFORE the routers. */
function createRewriteMiddleware(apiPrefix) {
  const { reverse } = build(apiPrefix);
  return function hshapikimRewrite(req, res, next) {
    const q = req.url.indexOf('?');
    const pathOnly = (q === -1 ? req.url : req.url.slice(0, q)).replace(/\/+$/, '');
    const target = reverse.get(pathOnly);
    if (target) req.url = target + (q === -1 ? '' : req.url.slice(q));
    return next();
  };
}

module.exports = { ENTRIES, build, createRewriteMiddleware };
