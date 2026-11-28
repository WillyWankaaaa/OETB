(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};
  var t = OETB.Testeur;

  var estNode = typeof require === 'function' && typeof global.OETB_RACINE_DEPOT !== 'undefined';
  if (!estNode) { return; }

  var fs = require('node:fs');
  var crypto = require('node:crypto');
  var depot = global.OETB_RACINE_DEPOT;
  var handoff = depot + '/SOURCES_ORIGINALES/ON_EST_TOUT_BIEN_WORK_HANDOFF';

  function lireInventaire() {
    var texte = fs.readFileSync(depot + '/INVENTAIRE_ET_VERIFICATIONS_v0.3.md', 'utf8');
    var lignes = texte.split('\n');
    var entrees = [];
    for (var i = 0; i < lignes.length; i++) {
      var m = lignes[i].match(/^\| (\S+) \| (\d+) \| `([0-9a-f]{64})` \|$/);
      if (m) { entrees.push({ chemin: m[1], octets: Number(m[2]), sha256: m[3] }); }
    }
    return entrees;
  }

  function sha256Fichier(chemin) {
    var h = crypto.createHash('sha256');
    h.update(fs.readFileSync(chemin));
    return h.digest('hex');
  }

  t.cas('Archives restaurées : les 34 fichiers du handoff correspondent aux SHA-256 de l\u2019inventaire', function () {
    var entrees = lireInventaire();
    t.egal(entrees.length, 34, '34 entrées inventoriées');
    for (var i = 0; i < entrees.length; i++) {
      var chemin = handoff + '/' + entrees[i].chemin;
      t.vrai(fs.existsSync(chemin), 'fichier présent : ' + entrees[i].chemin);
      var octets = fs.statSync(chemin).size;
      t.egal(octets, entrees[i].octets, 'taille conforme : ' + entrees[i].chemin);
      t.egal(sha256Fichier(chemin), entrees[i].sha256, 'SHA-256 conforme : ' + entrees[i].chemin);
    }
  });

  t.cas('Archives restaurées : les quatre prototypes historiques et le prompt original sont présents', function () {
    var prototypes = [
      '15_PROTOTYPES_LOGICIEL/habitat_parametrique_offline.html',
      '15_PROTOTYPES_LOGICIEL/habitat_vivant_v0.2_offline.html',
      '15_PROTOTYPES_LOGICIEL/habitat_vivant_v0.3_offline.html',
      '15_PROTOTYPES_LOGICIEL/habitat_clair_v0.4_offline.html'
    ];
    for (var i = 0; i < prototypes.length; i++) {
      t.vrai(fs.existsSync(handoff + '/' + prototypes[i]), 'prototype présent : ' + prototypes[i]);
    }
    t.vrai(fs.existsSync(depot + '/SOURCES_ORIGINALES/PROMPT_MAITRE_ORIGINAL.txt'), 'prompt original présent');
    t.vrai(fs.existsSync(depot + '/OETB_SOURCES_A_RESTAURER.zip'), 'archive de restauration conservée');
  });

})(typeof window !== 'undefined' ? window : globalThis);
