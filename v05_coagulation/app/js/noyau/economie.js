(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};

  function arrondi2(x) { return Math.round(x * 100) / 100; }

  function prixUnitaire(coutsDemo, componentId) {
    var liste = (coutsDemo && coutsDemo.prix_unitaires_demo) || [];
    for (var i = 0; i < liste.length; i++) {
      if (liste[i].composant_id === componentId) { return liste[i]; }
    }
    return null;
  }

  function calculerCoutDirect(metres, coutsDemo) {
    var lignes = [];
    var total = 0;
    var instances = (metres && metres.instances) || [];

    for (var i = 0; i < instances.length; i++) {
      var inst = instances[i];
      var pu = prixUnitaire(coutsDemo, inst.component_id);
      if (!pu) {
        lignes.push({
          component_id: inst.component_id,
          libelle_fr: inst.libelle_fr,
          quantite: inst.quantite,
          unite: inst.unite,
          statut: 'INCONNU',
          motif: 'Aucun prix unitaire DEMO : posté exclus des totaux (inconnu ≠ zéro, EX-21).',
          montant: null
        });
        continue;
      }
      var quantiteFacturee = (pu.unite === 'EUR/m2' && inst.surface_m2 != null) ? inst.surface_m2 : inst.quantite;
      var uniteFacturee = (quantiteFacturee !== inst.quantite) ? 'm2' : inst.unite;
      var montant = arrondi2(quantiteFacturee * pu.valeur);
      total = arrondi2(total + montant);
      lignes.push({
        component_id: inst.component_id,
        libelle_fr: inst.libelle_fr,
        quantite: quantiteFacturee,
        unite: uniteFacturee,
        prix_unitaire: pu.valeur,
        unite_prix: pu.unite,
        source_prix: pu.source,
        statut: 'DEMO',
        montant: montant
      });
    }

    return {
      statut: 'DEMO',
      devise: (coutsDemo && coutsDemo.devise) || 'EUR',
      taxe: (coutsDemo && coutsDemo.taxe) || 'HT',
      avertissement: (coutsDemo && coutsDemo.avertissement) || null,
      lignes: lignes,
      total_direct_demo: total,
      note: 'Coût direct DEMO = Σ (quantité facturée dérivée de la géométrie × prix unitaire fictif d\'archive). Les prix au m² sont appliqués à la surface dérivée, jamais à un nombre d\'unités (cohérence d\'unités, v0.5.1).'
    };
  }

  function cinqObjetsEx20(coutDirect, coutsDemo) {
    var allocation = (coutsDemo && coutsDemo.allocation_cout_complet) || {};
    return [
      {
        objet: 'Coût direct',
        definition: 'Ressources directement affectées au périmètre livré, quantités/unités.',
        statut: 'DEMO',
        valeur: coutDirect.total_direct_demo,
        note: 'Prix unitaires fictifs d\'archive (J-003) ; aucun coût DEMO n\'est présenté comme prix de marché.'
      },
      {
        objet: 'Coût complet',
        definition: 'Coût direct + allocations non déjà incluses, selon méthode approuvée.',
        statut: 'INCONNU',
        valeur: null,
        motif: allocation.motif || 'Méthode d\'allocation non validée (EX-20).'
      },
      {
        objet: 'Prix plancher soutenable',
        definition: 'Prix minimal couvrant coût complet et besoins économiques additionnels.',
        statut: 'INCONNU',
        valeur: null,
        motif: 'Dépend du coût complet, lui-même inconnu (D-010, EX-20).'
      },
      {
        objet: 'Marge',
        definition: 'Prix moins base de coût explicitement nommée.',
        statut: 'INCONNU',
        valeur: null,
        motif: 'Aucune base de coût ni politique de marge validée (EX-20).'
      },
      {
        objet: 'Surplus affectable',
        definition: 'Montant réellement allouable après obligations, risques, financement et réserves.',
        statut: 'INCONNU',
        valeur: null,
        motif: 'Résultat comptable ≠ liquidités disponibles ; revue financière requise (R-10, EX-20).'
      }
    ];
  }

  function assembler(metres, coutsDemo) {
    var coutDirect = calculerCoutDirect(metres, coutsDemo);
    var inconnus = [];
    var lignes = coutDirect.lignes;
    for (var i = 0; i < lignes.length; i++) {
      if (lignes[i].statut === 'INCONNU') { inconnus.push(lignes[i].component_id); }
    }

    return {
      statut_nature: 'SIMULATION_DEMO',
      cout_direct: coutDirect,
      cinq_objets_ex20: cinqObjetsEx20(coutDirect, coutsDemo),
      inconnus: inconnus,
      regle_inconnu_non_zero: 'EX-21 : un objet inconnu n\'est jamais remplacé par zéro ; il est exclu des totaux et listé.',
      sources: (coutsDemo && coutsDemo.sources) || []
    };
  }

  OETB.Economie = {
    calculerCoutDirect: calculerCoutDirect,
    cinqObjetsEx20: cinqObjetsEx20,
    assembler: assembler,
    prixUnitaire: prixUnitaire
  };
})(typeof window !== 'undefined' ? window : globalThis);
