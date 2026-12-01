(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};
  var t = OETB.Testeur;
  var CV = OETB.CoutsVivants;
  var D = OETB.DONNEES;

  function canonique() {
    return JSON.parse(JSON.stringify(D.couts_demo));
  }

  function puVersCarte(base) {
    var carte = {};
    var liste = base.prix_unitaires_demo || [];
    for (var i = 0; i < liste.length; i++) { carte[liste[i].composant_id] = liste[i]; }
    return carte;
  }

  function packNative() {
    return {
      schema: CV.SCHEMA_NATIF,
      nom: 'PACK_TEST_V053',
      prix_unitaires: [
        { composant_id: 'COMP-CLOISON-DEMO', valeur: 22, unite: 'EUR/m2', note: 'Essai vague B.' }
      ]
    };
  }

  function heritageV03() {
    return {
      schema: 'habitat-vivant-cost-pack-v0.3',
      nom: 'HERITAGE_TEST',
      database: {
        infill: {
          earthstraw: { material_eur_m2: 14, labor_h_m2: 0.72, maintenance_eur_m2_y: 0.3, eco_index: 94 },
          straw: { material_eur_m2: 19, labor_h_m2: 0.68, maintenance_eur_m2_y: 0.35, eco_index: 91 }
        },
        production: { '2d': { factory_eur_m2: 128, labor_factor: 0.82 } }
      }
    };
  }

  t.cas('Coûts vivants : pack natif valide appliqué — base effective modifiée, base canonique intacte', function () {
    var avant = JSON.stringify(D.couts_demo);
    var r = CV.importerEtAppliquer(packNative(), D.catalogue_demo, D.couts_demo);
    t.vrai(r.ok, 'import accepté');
    t.egal(r.mode, 'NATIVE', 'mode natif');
    var carte = puVersCarte(CV.coutsEffectifs(D.couts_demo));
    t.egal(carte['COMP-CLOISON-DEMO'].valeur, 22, 'prix remplacé dans la base effective');
    t.egal(carte['COMP-CLOISON-DEMO'].source, 'PACK_IMPORT:PACK_TEST_V053', 'provenance tracée');
    t.egal(JSON.stringify(D.couts_demo), avant, 'base canonique JAMAIS mutee');
    t.egal(CV.etatBase().mode, 'PACK_IMPORT', 'mode de base = PACK_IMPORT');
  });

  t.cas('Coûts vivants : entrées invalides mises en quarantaine, entrées valides quand même appliquées', function () {
    var pack = {
      schema: CV.SCHEMA_NATIF,
      nom: 'PACK_PARTIEL',
      prix_unitaires: [
        { composant_id: 'COMP-INEXISTANT', valeur: 10, unite: 'EUR/u' },
        { composant_id: 'COMP-CLOISON-DEMO', valeur: -5, unite: 'EUR/m2' },
        { composant_id: 'COMP-CLOISON-DEMO', valeur: 22, unite: 'EUR/m2' },
        { composant_id: 'COMP-STRUCT-POTEAU-DEMO', valeur: 95, unite: 'EUR/semaine' }
      ]
    };
    var r = CV.traiterPack(pack, D.catalogue_demo);
    t.vrai(r.ok, 'le pack reste applicable');
    t.egal(r.appliques.length, 1, 'une seule entrée valide');
    t.egal(r.quarantaine.length, 3, 'trois entrées en quarantaine');
    var motifs = r.quarantaine.map(function (q) { return q.motif; }).join(' | ');
    t.vrai(motifs.indexOf('inconnu du catalogue') !== -1, 'quarantaine : composant inconnu');
    t.vrai(motifs.indexOf('strictement positif') !== -1, 'quarantaine : valeur négative');
    t.vrai(motifs.indexOf('unité non acceptée') !== -1, 'quarantaine : unité hors liste');
  });

  t.cas('Coûts vivants : clé dangereuse __proto__ → rejet total (S-09), rien appliqué', function () {
    var pack = JSON.parse('{"schema":"oetb-pack-couts-v0.5","nom":"PACK_TOXIQUE","__proto__":{"pollue":true},"prix_unitaires":[{"composant_id":"COMP-CLOISON-DEMO","valeur":22,"unite":"EUR/m2"}]}');
    var r = CV.traiterPack(pack, D.catalogue_demo);
    t.vrai(!r.ok, 'pack rejeté');
    t.vrai(r.erreurs[0].indexOf('S-09') !== -1, 'erreur explicite S-09');
  });

  t.cas('Coûts vivants : schéma inconnu ou absent → rejet total (EX-14)', function () {
    var sansSchema = CV.traiterPack({ nom: 'X', prix_unitaires: [] }, D.catalogue_demo);
    t.vrai(!sansSchema.ok, 'schéma absent rejeté');
    t.vrai(sansSchema.erreurs[0].indexOf('EX-14') !== -1, 'erreur explicite EX-14');
    var inconnu = CV.traiterPack({ schema: 'pack-magique-v99', nom: 'X', prix_unitaires: [{ composant_id: 'COMP-CLOISON-DEMO', valeur: 22, unite: 'EUR/m2' }] }, D.catalogue_demo);
    t.vrai(!inconnu.ok, 'schéma inconnu rejeté');
    t.vrai(inconnu.erreurs[0].indexOf('Schéma inconnu') === 0, 'erreur explicite schéma inconnu');
  });

  t.cas('Coûts vivants : pack héritage v0.3 reconnu, valeurs archivées (dont eco_index signalé), rien appliqué', function () {
    var r = CV.traiterPack(heritageV03(), D.catalogue_demo);
    t.vrai(r.ok, 'pack héritage accepté');
    t.egal(r.mode, 'HERITAGE', 'mode héritage');
    t.egal(r.heritage.length, 10, '10 valeurs feuilles archivées');
    var eco = r.heritage.filter(function (h) { return h.cle === 'eco_index'; });
    t.egal(eco.length, 2, 'deux eco_index repérés');
    t.vrai(eco[0].note.indexOf('J-001') !== -1, 'note J-001 sur eco_index');
    t.egal(r.heritage.filter(function (h) { return h.statut === 'ARCHIVE_HERITAGE'; }).length, 10, 'statut ARCHIVE_HERITAGE');
    var nbPacksAvant = CV.etatBase().packs_appliques.length;
    var baseAvant = JSON.stringify(CV.coutsEffectifs(D.couts_demo));
    CV.importerEtAppliquer(heritageV03(), D.catalogue_demo, D.couts_demo);
    t.egal(CV.etatBase().packs_appliques.length, nbPacksAvant, 'héritage importé : aucun pack appliqué à la base (D-013)');
    t.egal(JSON.stringify(CV.coutsEffectifs(D.couts_demo)), baseAvant, 'base effective inchangée par un import héritage');
  });

  t.cas('Coûts vivants : historique horodaté tracé (import refusé, héritage, application)', function () {
    CV.traiterPack({ schema: 'inconnu-v99' }, D.catalogue_demo);
    CV.importerEtAppliquer({ schema: 'inconnu-v99' }, D.catalogue_demo, D.couts_demo);
    CV.importerEtAppliquer(heritageV03(), D.catalogue_demo, D.couts_demo);
    var types = CV.etatBase().historique.map(function (h) { return h.type; });
    t.vrai(types.indexOf('import_refuse') !== -1, 'import refusé journalisé');
    t.vrai(types.indexOf('heritage_archive') !== -1, 'héritage archivé journalisé');
    t.vrai(types.indexOf('pack_applique') !== -1, 'pack appliqué journalisé');
    t.vrai(CV.etatBase().historique[0].date.length >= 20, 'entrées horodatées');
  });

  t.cas('Coûts vivants : réinitialisation → retour base canonique DEMO', function () {
    CV.importerEtAppliquer(packNative(), D.catalogue_demo, D.couts_demo);
    t.egal(CV.etatBase().mode, 'PACK_IMPORT', 'base effective active avant reset');
    CV.reinitialiser();
    t.egal(CV.etatBase().mode, 'CANONIQUE_DEMO', 'retour canonique');
    t.egal(CV.etatBase().packs_appliques.length, 0, 'plus de packs appliqués');
    var types = CV.etatBase().historique.map(function (h) { return h.type; });
    t.vrai(types.indexOf('reinitialisation') !== -1, 'réinitialisation journalisée');
    t.proche(puVersCarte(CV.coutsEffectifs(D.couts_demo))['COMP-CLOISON-DEMO'].valeur, 20, 0.01, 'prix canonique DEMO restauré');
  });

  t.cas('Coûts vivants + modèle : construire avec base importée → meta.base_couts tracée, coût recalculé, canonique intacte', function () {
    var avant = JSON.stringify(D.couts_demo);
    CV.importerEtAppliquer(packNative(), D.catalogue_demo, D.couts_demo);
    var donnees = Object.assign({}, D, { couts_demo: CV.coutsEffectifs(D.couts_demo) });
    var m = OETB.Modele.construire({
      habitants: 4, surface_demandee_m2: 95, chambres_souhaitees: 3, niveaux: 2,
      travee_m: 3.6, profondeur_m: 3.6
    }, donnees);
    t.egal(m.meta.base_couts.mode, 'PACK_IMPORT', 'meta base_couts = PACK_IMPORT');
    t.egal(m.meta.base_couts.packs.length, 1, 'un pack référencé dans meta');
    var ligne = null;
    for (var i = 0; i < m.economie.cout_direct.lignes.length; i++) {
      if (m.economie.cout_direct.lignes[i].component_id === 'COMP-CLOISON-DEMO') { ligne = m.economie.cout_direct.lignes[i]; }
    }
    t.vrai(ligne !== null, 'ligne cloison présente');
    t.egal(ligne.source_prix, 'PACK_IMPORT:PACK_TEST_V053', 'source prix = pack importé');
    t.vrai(m.economie.cout_direct.total_direct_demo !== 36333.6, 'total recalculé avec le pack (≠ référence canonique)');
    t.egal(JSON.stringify(D.couts_demo), avant, 'base canonique toujours intacte après construire');
    CV.reinitialiser();
  });

  t.cas('Coûts vivants : absence de localStorage (Node) dégradée en mémoire sans erreur', function () {
    t.vrai(typeof global.localStorage === 'undefined', 'pas de localStorage dans le contexte de tests');
    var r = CV.importerEtAppliquer(packNative(), D.catalogue_demo, D.couts_demo);
    t.vrai(r.ok, 'import fonctionne quand même');
    CV.reinitialiser();
  });
})(typeof window !== 'undefined' ? window : globalThis);
