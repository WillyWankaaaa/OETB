(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};
  var t = OETB.Testeur;
  var RV = OETB.ReglesVivantes;
  var D = OETB.DONNEES;

  function canonique() {
    return JSON.parse(JSON.stringify(D.pack_regles_demo));
  }

  function regleValide(overrides) {
    var base = {
      id: 'PROG-EMPRISE-URBAINE',
      severity: 'PREFERENCE',
      status: 'DRAFT',
      entree: 'geometrie.surfaces.emprise_m2.valeur',
      logique: { type: 'max', max: 80 },
      message: 'Emprise au sol au plus 80 m\u00b2 (hypoth\u00e8se DEMO).',
      remedies: ['R\u00e9duire la grille', 'Repasser sur deux niveaux'],
      source_refs: ['EXEMPLE_DEMO (pack d\u0027exemple v0.5.6, hypoth\u00e8se DEMO)']
    };
    var r = JSON.parse(JSON.stringify(base));
    if (overrides) {
      for (var k in overrides) { r[k] = overrides[k]; }
    }
    return r;
  }

  function packValide() {
    return {
      schema: RV.SCHEMA_NATIF,
      nom: 'PACK_TEST_V056',
      regles: [regleValide()]
    };
  }

  t.cas('R\u00e8gles vivants : pack natif valide appliqu\u00e9 \u2014 r\u00e8gle \u00e9valu\u00e9e, pack canonique intact, mode PACK_IMPORT', function () {
    var avant = JSON.stringify(D.pack_regles_demo);
    var r = RV.importerEtAppliquer(packValide(), D.pack_regles_demo);
    t.vrai(r.ok, 'import accept\u00e9');
    t.egal(r.appliquees.length, 1, 'une r\u00e8gle appliqu\u00e9e');
    t.egal(r.quarantaine.length, 0, 'aucune quarantaine');

    var pack = RV.packEffectif(D.pack_regles_demo);
    t.vrai(pack !== D.pack_regles_demo, 'pack effectif distinct du canonique');
    var ids = pack.regles.map(function (x) { return x.id; });
    t.vrai(ids.indexOf('PROG-EMPRISE-URBAINE') !== -1, 'r\u00e8gle import\u00e9e pr\u00e9sente dans le pack effectif');
    t.egal(pack.packs_importes.length, 1, 'un pack r\u00e9f\u00e9renc\u00e9');
    t.egal(pack.packs_importes[0].nom, 'PACK_TEST_V056', 'nom du pack trac\u00e9');
    t.egal(pack.packs_importes[0].nb_regles_appliquees, 1, 'compteur de r\u00e8gles appliqu\u00e9es');

    var donnees = Object.assign({}, D, { pack_regles_demo: pack });
    var m = OETB.Modele.construire({
      habitants: 4, surface_demandee_m2: 95, chambres_souhaitees: 3, niveaux: 2,
      travee_m: 3.6, profondeur_m: 3.6
    }, donnees);
    var ev = null;
    for (var i = 0; i < m.regles.evaluations.length; i++) {
      if (m.regles.evaluations[i].regle_id === 'PROG-EMPRISE-URBAINE') { ev = m.regles.evaluations[i]; }
    }
    t.vrai(ev !== null, 'r\u00e8gle import\u00e9e \u00e9valu\u00e9e par le mod\u00e8le');
    t.egal(ev.resultat, 'SATISFAIT', 'r\u00e8gle d\u0027exemple \u00e9valu\u00e9e honn\u00eatement (emprise 60.84 \u2264 80)');
    t.egal(ev.pack_source, 'PACK_IMPORT:PACK_TEST_V056', 'provenance trac\u00e9e sur l\u0027\u00e9valuation');
    t.egal(m.meta.base_regles.mode, 'PACK_IMPORT', 'meta base_regles = PACK_IMPORT');

    t.egal(JSON.stringify(D.pack_regles_demo), avant, 'pack canonique JAMAIS mute');
    t.egal(RV.etatBase().mode, 'PACK_IMPORT', 'mode de base = PACK_IMPORT');
    RV.reinitialiser();
  });

  t.cas('R\u00e8gles vivants : r\u00e8gle dur (HARD_SAFETY / HARD_REGULATORY) jamais importable \u2014 quarantaine, valides quand m\u00eame appliqu\u00e9es', function () {
    var pack = {
      schema: RV.SCHEMA_NATIF,
      nom: 'PACK_DUR',
      regles: [
        regleValide({ id: 'SEC-TEST-DUR', severity: 'HARD_SAFETY', status: 'VALIDATED' }),
        regleValide({ id: 'REG-TEST-DUR', severity: 'HARD_REGULATORY' }),
        regleValide({ id: 'PROG-OK-TEST', severity: 'ROBUSTNESS' })
      ]
    };
    var r = RV.traiterPack(pack);
    t.vrai(r.ok, 'le pack reste applicable (r\u00e8gles douces valides)');
    t.egal(r.appliquees.length, 1, 'une seule r\u00e8gle appliqu\u00e9e');
    t.egal(r.quarantaine.length, 2, 'deux r\u00e8gles dures en quarantaine');
    var motifs = r.quarantaine.map(function (q) { return q.motif; }).join(' | ');
    t.vrai(motifs.indexOf('HARD_SAFETY') !== -1, 'quarantaine : HARD_SAFETY signal\u00e9e');
    t.vrai(motifs.indexOf('EX-10') !== -1 && motifs.indexOf('EX-11') !== -1, 'motif r\u00e9f\u00e9rence EX-10/EX-11');
  });

  t.cas('R\u00e8gles vivants : entr\u00e9es invalides mises en quarantaine avec motif motiv\u00e9', function () {
    var pack = {
      schema: RV.SCHEMA_NATIF,
      nom: 'PACK_PARTIEL',
      regles: [
        regleValide({ id: 'R-SEV-INCONNUE', severity: 'SUPER_DUR' }),
        regleValide({ id: 'R-STATUT-INCONNU', status: 'DRAFT-PLUS' }),
        regleValide({ id: 'R-TYPE-INCONNU', logique: { type: 'magique' } }),
        regleValide({ id: 'R-BORNES-INVERSEES', logique: { type: 'entre_bornes', min: 90, max: 50 } }),
        regleValide({ id: 'R-SANS-SOURCE', source_refs: [] }),
        regleValide({ id: 'R-REMEDIES-MAUVAIS', remedies: 'revoir le plan' })
      ]
    };
    var r = RV.traiterPack(pack);
    t.vrai(!r.ok, 'aucune r\u00e8gle valide \u2192 pack refus\u00e9');
    t.egal(r.quarantaine.length, 6, 'six r\u00e8gles en quarantaine');
    t.vrai(r.erreurs[0].indexOf('Aucune r\u00e8gle applicable') === 0, 'erreur explicite : rien d\u0027applicable');
    var motifs = r.quarantaine.map(function (q) { return q.motif; }).join(' | ');
    t.vrai(motifs.indexOf('s\u00e9v\u00e9rit\u00e9 inconnue') !== -1, 'quarantaine : s\u00e9v\u00e9rit\u00e9 inconnue');
    t.vrai(motifs.indexOf('statut de r\u00e8gle inconnu') !== -1, 'quarantaine : statut inconnu');
    t.vrai(motifs.indexOf('type de logique non reconnu') !== -1, 'quarantaine : type de logique inconnu');
    t.vrai(motifs.indexOf('min doit \u00eatre \u2264 max') !== -1, 'quarantaine : bornes invers\u00e9es');
    t.vrai(motifs.indexOf('source_refs') !== -1, 'quarantaine : source_refs absente/vide');
    t.vrai(motifs.indexOf('remedies') !== -1, 'quarantaine : remedies non tableau');
  });

  t.cas('R\u00e8gles vivants : doublon d\u0027id dans un m\u00eame pack \u2192 seule la premi\u00e8re entr\u00e9e compte', function () {
    var pack = {
      schema: RV.SCHEMA_NATIF,
      nom: 'PACK_DOUBLON',
      regles: [
        regleValide({ id: 'PROG-DOUBLON', logique: { type: 'max', max: 80 } }),
        regleValide({ id: 'PROG-DOUBLON', logique: { type: 'max', max: 60 } })
      ]
    };
    var r = RV.traiterPack(pack);
    t.vrai(r.ok, 'pack applicable');
    t.egal(r.appliquees.length, 1, 'premi\u00e8re entr\u00e9e appliqu\u00e9e');
    t.egal(r.appliquees[0].logique.max, 80, 'c\u0027est bien la premi\u00e8re version (max 80)');
    t.egal(r.quarantaine.length, 1, 'deuxi\u00e8me entr\u00e9e en quarantaine');
    t.vrai(r.quarantaine[0].motif.indexOf('Doublon') === 0, 'motif doublon explicite');
  });

  t.cas('R\u00e8gles vivants : cl\u00e9 dangereuse __proto__ \u2192 rejet total (S-09), rien appliqu\u00e9', function () {
    var pack = JSON.parse('{"schema":"oetb-pack-regles-v0.5","nom":"PACK_TOXIQUE","__proto__":{"pollue":true},"regles":[{"id":"R-X","severity":"PREFERENCE","status":"DRAFT","entree":"x","logique":{"type":"max","max":1},"remedies":["y"],"source_refs":["z"]}]}');
    var r = RV.traiterPack(pack);
    t.vrai(!r.ok, 'pack rejet\u00e9');
    t.vrai(r.erreurs[0].indexOf('S-09') !== -1, 'erreur explicite S-09');
  });

  t.cas('R\u00e8gles vivants : sch\u00e9ma inconnu ou absent \u2192 rejet total (EX-14)', function () {
    var sansSchema = RV.traiterPack({ nom: 'X', regles: [regleValide()] });
    t.vrai(!sansSchema.ok, 'sch\u00e9ma absent rejet\u00e9');
    t.vrai(sansSchema.erreurs[0].indexOf('EX-14') !== -1, 'erreur explicite EX-14');
    var inconnu = RV.traiterPack({ schema: 'pack-regles-magique-v99', nom: 'X', regles: [regleValide()] });
    t.vrai(!inconnu.ok, 'sch\u00e9ma inconnu rejet\u00e9');
    t.vrai(inconnu.erreurs[0].indexOf('Sch\u00e9ma inconnu') === 0, 'erreur explicite sch\u00e9ma inconnu');
  });

  t.cas('R\u00e8gles vivants : remplacement par id \u2014 PROG-SURF-UTILE red\u00e9fini \u2192 une seule \u00e9valuation, source trac\u00e9e, canonique intact', function () {
    var avant = JSON.stringify(D.pack_regles_demo);
    var pack = {
      schema: RV.SCHEMA_NATIF,
      nom: 'PACK_REDEF',
      regles: [regleValide({ id: 'PROG-SURF-UTILE', severity: 'PREFERENCE', logique: { type: 'min', min: 90 }, remedies: ['Augmenter la grille'], source_refs: ['PACK_REDEF (test)'] })]
    };
    var r = RV.importerEtAppliquer(pack, D.pack_regles_demo);
    t.vrai(r.ok, 'import accept\u00e9');

    var packEff = RV.packEffectif(D.pack_regles_demo);
    var nb = 0;
    for (var i = 0; i < packEff.regles.length; i++) {
      if (packEff.regles[i].id === 'PROG-SURF-UTILE') { nb++; }
    }
    t.egal(nb, 1, 'une seule r\u00e8gle PROG-SURF-UTILE (remplacement, pas doublon)');
    t.egal(packEff.regles.filter(function (x) { return x.id === 'PROG-SURF-UTILE'; })[0].pack_source, 'PACK_IMPORT:PACK_REDEF', 'r\u00e8gle remplac\u00e9e trac\u00e9e par pack_source');

    var donnees = Object.assign({}, D, { pack_regles_demo: packEff });
    var m = OETB.Modele.construire({
      habitants: 4, surface_demandee_m2: 95, chambres_souhaitees: 3, niveaux: 2,
      travee_m: 3.6, profondeur_m: 3.6
    }, donnees);
    var evs = m.regles.evaluations.filter(function (e) { return e.regle_id === 'PROG-SURF-UTILE'; });
    t.egal(evs.length, 1, 'une seule \u00e9valuation pour PROG-SURF-UTILE');
    t.egal(evs[0].pack_source, 'PACK_IMPORT:PACK_REDEF', 'source de la r\u00e8gle import\u00e9e');
    t.egal(m.meta.base_regles.mode, 'PACK_IMPORT', 'mode PACK_IMPORT dans meta');
    t.egal(JSON.stringify(D.pack_regles_demo), avant, 'canonique toujours intact');
    RV.reinitialiser();
  });

  t.cas('R\u00e8gles vivants : r\u00e9initialisation \u2192 retour au pack canonique DEMO, historique trac\u00e9, Node s\u00e9curis\u00e9 sans localStorage', function () {
    var r1 = RV.importerEtAppliquer(packValide(), D.pack_regles_demo);
    t.vrai(r1.ok, 'import pr\u00e9alable');
    RV.importerEtAppliquer({ schema: 'inconnu-v99' }, D.pack_regles_demo);
    RV.reinitialiser();
    t.egal(RV.etatBase().mode, 'CANONIQUE_DEMO', 'retour canonique');
    t.egal(RV.etatBase().packs_importes.length, 0, 'plus de packs import\u00e9s');
    var types = RV.etatBase().historique.map(function (h) { return h.type; });
    t.vrai(types.indexOf('import_refuse') !== -1, 'import refus\u00e9 journalis\u00e9');
    t.vrai(types.indexOf('pack_applique') !== -1, 'pack appliqu\u00e9 journalis\u00e9');
    t.vrai(types.indexOf('reinitialisation') !== -1, 'r\u00e9initialisation journalis\u00e9e');
    t.vrai(RV.etatBase().historique[0].date.length >= 20, 'entr\u00e9es horodat\u00e9es');
    t.egal(RV.packEffectif(D.pack_regles_demo).regles.length, D.pack_regles_demo.regles.length, 'pack canonique restaur\u00e9');
    t.vrai(typeof global.localStorage === 'undefined', 'pas de localStorage dans le contexte de tests (persistance d\u00e9grad\u00e9e en m\u00e9moire)');
  });
})(typeof window !== 'undefined' ? window : globalThis);
