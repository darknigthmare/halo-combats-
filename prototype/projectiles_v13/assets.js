(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.HaloProjectileAssets = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  return {
    base: '../',
    referenceProfile: 'Halo Infinite · CU32, 30 avril 2024',
    assets: {
      chief: { path: 'assets/characters_wave4/chief_infinite_neutral_right_v01.png', width: 1024, height: 1536, bbox: [25, 17, 1010, 1476] },
      frag: { path: 'assets/projectiles_wave10/frag_infinite_initial_v01.png', width: 1050, height: 1498, bbox: [22, 48, 1027, 1453] },
      plasma: { path: 'assets/projectiles_wave10/plasma_grenade_infinite_initial_v01.png', width: 1261, height: 1247, bbox: [232, 210, 1004, 1007] },
      spike: { path: 'assets/projectiles_wave10/spike_infinite_profile_right_v01.png', width: 2172, height: 724, bbox: [88, 12, 2111, 709] },
      needler: { path: 'assets/projectiles_wave10/needler_shard_infinite_right_v01.png', width: 2172, height: 724, bbox: [129, 230, 1996, 528] },
      dynamo: { path: 'assets/projectiles_wave13/dynamo_infinite_static_v01.png', width: 974, height: 1615, bbox: [33, 33, 946, 1584] }
    },
    sources: [
      { title: 'Inventaire officiel Halo Infinite', url: 'https://support.halowaypoint.com/hc/en-us/articles/6882880281364-Halo-Infinite-Weapon-Equipment-and-Vehicle-Inventory', supports: 'Fragmentation avec rebond, plasma adhésif, cristaux guidés et supercombine; absence d’adhérence des aiguilles aux véhicules et structures.' },
      { title: 'Sandbox CU32 · Banished Honor', url: 'https://www.halowaypoint.com/news/banished-honor-sandbox', supports: 'Jovokada : temporisation au repos, sans détonation en vol; profil retenu de 1,2 seconde.' }
    ],
    descriptions: {
      frag: 'Lancez en cloche et exploitez le rebond. La M9 explose au terme de sa fusée, même après un changement d’émetteur.',
      plasma: 'Visez directement une cible mobile : la grenade reste attachée jusqu’à la détonation. Elle rebondit contre le décor.',
      spike: 'La fusée commence à l’adhérence ou au repos. Douze éclats partent à la détonation, avec un plafond de dégâts par explosion.',
      needler: 'Maintenez le tir : sept cristaux d’un même émetteur sur une cible vivante déclenchent un supercombine. Les véhicules et structures ne les accumulent pas.',
      dynamo: 'Le premier contact arme le champ électrique. Ses impulsions espacées infligent des dégâts de proximité pendant une durée limitée ; le couvert les bloque.'
    }
  };
});
