(function (global) {
  'use strict';
  var OETB = global.OETB;

  var etat = {
    vue: 'programme',
    entrees: null,
    modele: null,
    erreur: null,
    modeAvance: false
  };

  function presetParDefaut() {
    var p = OETB.DONNEES.famille95.programme;
    var t = OETB.DONNEES.famille95.trame;
    return {
      habitants: p.habitants,
      surface_demandee_m2: p.surface_demandee_m2,
      chambres_souhaitees: p.chambres_souhaitees,
      niveaux: p.niveaux,
      travee_m: t.travee_m,
      profondeur_m: t.profondeur_m
    };
  }

  function donneesEffectives() {
    return Object.assign({}, OETB.DONNEES, {
      couts_demo: OETB.CoutsVivants.coutsEffectifs(OETB.DONNEES.couts_demo),
      pack_regles_demo: OETB.ReglesVivantes.packEffectif(OETB.DONNEES.pack_regles_demo)
    });
  }

  function recalculer(entrees) {
    etat.entrees = entrees || presetParDefaut();
    etat.modele = null;
    etat.erreur = null;
    try {
      etat.modele = OETB.Modele.construire(etat.entrees, donneesEffectives());
      OETB.Modele.validerModele(etat.modele);
    } catch (e) {
      etat.erreur = (e && e.message) || String(e);
    }
    rendre();
  }

  function rendre() {
    var contenu = document.getElementById('contenu');
    contenu.textContent = '';

    if (etat.erreur) {
      var carte = document.createElement('section');
      carte.className = 'carte';
      var h = document.createElement('h2');
      h.textContent = 'Entrée refusée';
      carte.appendChild(h);
      var p = document.createElement('p');
      p.className = 'champ-erreur';
      p.textContent = 'Raison : ' + etat.erreur;
      carte.appendChild(p);
      var note = document.createElement('p');
      note.className = 'note';
      note.textContent = 'Conséquence : aucun modèle n\'est calculé avec ces entrées. Remèdes : corriger la valeur signalée ou réappliquer le preset FAMILLE 95.';
      carte.appendChild(note);
      contenu.appendChild(carte);
      return;
    }

    var renderers = {
      programme: function () { return OETB.Vues.vueProgramme(etat.modele, recalculer); },
      geometrie: function () { return OETB.Vues.vueGeometrie(etat.modele, dessinerPlan); },
      composants: function () { return OETB.Vues.vueComposants(etat.modele); },
      regles: function () { return OETB.Vues.vueRegles(etat.modele, etat.modeAvance); },
      economie: function () { return OETB.Vues.vueEconomie(etat.modele); },
      variantes: function () { return OETB.Vues.vueVariantes(donneesEffectives(), dessinerPlan); },
      etat: function () { return OETB.Vues.vueEtat(etat.modele); }
    };
    contenu.appendChild(renderers[etat.vue]());
  }

  /* ─────────── Dessin des plans ─────────── */
  function dessinerPlan(canvas, g, niveau) {
    var ctx = canvas.getContext('2d');
    var W = canvas.width;
    var H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    var L = g.dimensions_exterieures_m.longueur;
    var l = g.dimensions_exterieures_m.largeur;
    var marge = 70;
    var echelle = Math.min((W - 2 * marge) / L, (H - 2 * marge) / l);
    var ox = (W - L * echelle) / 2;
    var oy = (H - l * echelle) / 2;

    function X(x) { return ox + x * echelle; }
    function Y(y) { return oy + y * echelle; }

    var couleurs = {
      sejour_cuisine: '#f3e2c2',
      sdb: '#d9e8f2',
      entree_circulation: '#e8e2f0',
      chambre: '#e2f0e2',
      tech: '#f2dfdf',
      libre: '#f7f5ef'
    };

    var b = g.travee_m;
    var p = g.profondeur_m;
    var ef = g.epaisseurs_m.facade;
    var ec = g.epaisseurs_m.cloison;

    var espaces = (g.espaces && g.espaces.espaces) || [];
    var espacesNiveau = espaces.filter(function (es) { return es.niveau === niveau; });

    var celluleEspace = {};
    espacesNiveau.forEach(function (es) {
      es.cellules.forEach(function (c) {
        celluleEspace[c.col + ',' + c.row] = es;
      });
    });

    for (var r = 0; r < g.rows; r++) {
      for (var c = 0; c < g.cols; c++) {
        var es = celluleEspace[c + ',' + r];
        ctx.fillStyle = couleurs[es ? es.type : 'libre'];
        ctx.fillRect(X(c * b), Y(r * p), b * echelle, p * echelle);
        ctx.strokeStyle = '#c8bfa8';
        ctx.lineWidth = 1;
        ctx.strokeRect(X(c * b), Y(r * p), b * echelle, p * echelle);
        if (es) {
          ctx.fillStyle = '#4a4238';
          ctx.font = '12px Verdana, sans-serif';
          ctx.textAlign = 'center';
          var cx = X(c * b + b / 2);
          var cy = Y(r * p + p / 2);
          var mots = es.libelle_fr.split(' / ');
          if (mots.length > 1) {
            ctx.fillText(mots[0], cx, cy - 6);
            ctx.fillText(mots[1], cx, cy + 8);
          } else {
            ctx.fillText(es.libelle_fr, cx, cy);
          }
          ctx.fillText(Math.round(b * p * 100) / 100 + ' m²', cx, cy + (mots.length > 1 ? 22 : 16));
        }
      }
    }

    ctx.strokeStyle = '#2b2620';
    ctx.lineWidth = Math.max(4, ef * echelle);
    ctx.strokeRect(X(0), Y(0), L * echelle, l * echelle);
    ctx.lineWidth = Math.max(2, ec * echelle);
    for (var ci = 1; ci < g.cols; ci++) {
      ctx.beginPath();
      ctx.moveTo(X(ci * b), Y(0));
      ctx.lineTo(X(ci * b), Y(l));
      ctx.stroke();
    }
    for (var ri = 1; ri < g.rows; ri++) {
      ctx.beginPath();
      ctx.moveTo(X(0), Y(ri * p));
      ctx.lineTo(X(L - 2 * ef), Y(ri * p));
      ctx.stroke();
    }

    /* Ouvertures positionnées (géométrie v2) : fenêtres centrées par module
       de façade, porte d'entrée sur la façade ouest — positions réelles. */
    var ouvertures = (g.ouvertures_positionnees && g.ouvertures_positionnees.ouvertures) || [];
    ouvertures.filter(function (o) { return o.niveau === niveau && o.type === 'fenetre'; }).forEach(function (o) {
      var demi = (o.largeur_m / 2) * echelle;
      if (o.cote === 'nord') { dessinerSegment(X(o.position_m), Y(0), X(o.position_m), Y(0), demi, '#5898c0'); }
      else if (o.cote === 'sud') { dessinerSegment(X(o.position_m), Y(l), X(o.position_m), Y(l), demi, '#5898c0'); }
      else if (o.cote === 'ouest') { dessinerSegment(X(0), Y(o.position_m), X(0), Y(o.position_m), demi, '#5898c0'); }
      else { dessinerSegment(X(L), Y(o.position_m), X(L), Y(o.position_m), demi, '#5898c0'); }
    });
    ouvertures.filter(function (o) { return o.niveau === niveau && o.type === 'porte_entree'; }).forEach(function (o) {
      var demi = (o.largeur_m / 2) * echelle;
      if (o.cote === 'ouest') {
        dessinerSegment(X(0), Y(o.position_m), X(0), Y(o.position_m), demi, '#8a6820');
        ctx.fillStyle = '#8a6820';
        ctx.font = '12px Verdana, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('entrée', X(-0.3), Y(o.position_m) + 4);
      }
    });

    ctx.fillStyle = '#6b6252';
    ctx.font = '13px Verdana, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Échelle indicative — géométrie ' + g.version + ' (SIMULATION_DEMO, épaisseurs A_VÉRIFIER)', 12, H - 12);
    ctx.fillText(Math.round(L * 100) / 100 + ' m', ox + (L * echelle) / 2 - 20, oy - 8);
    ctx.save();
    ctx.translate(ox - 16, oy + (l * echelle) / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(Math.round(l * 100) / 100 + ' m', -20, 0);
    ctx.restore();

    function dessinerSegment(x1, y1, x2, y2, demi, couleur) {
      ctx.strokeStyle = couleur;
      ctx.lineWidth = Math.max(3, 0.12 * echelle);
      ctx.beginPath();
      if (Math.abs(y2 - y1) < 0.001) {
        ctx.moveTo(x1 - demi, y1);
        ctx.lineTo(x2 + demi, y2);
      } else {
        ctx.moveTo(x1, y1 - demi);
        ctx.lineTo(x2, y2 + demi);
      }
      ctx.stroke();
    }
  }

  /* ─────────── Export d'étude (EX-12) ─────────── */
  function exporter() {
    if (!etat.modele) { return; }
    var export_ = JSON.parse(JSON.stringify(etat.modele));
    export_.meta.type_export = 'ETUDE_SIMULATION';
    export_.meta.note_export = 'Export d\'étude identifié — pas une libération de fabrication (EX-12).';
    var blob = new global.Blob([JSON.stringify(export_, null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'oetb-etude-' + etat.modele.geometrie.version + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(a.href);
  }

  /* ─────────── Onglets ─────────── */
  function installerOnglets() {
    var boutons = document.querySelectorAll('.onglets button');
    boutons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        boutons.forEach(function (b) { b.setAttribute('aria-selected', b === btn ? 'true' : 'false'); });
        etat.vue = btn.getAttribute('data-vue');
        rendre();
      });
    });
  }

  /* ─────────────────── Coûts vivants (vague B) ─────────────────── */
  function afficherMessageCouts(texte) {
    document.getElementById('message-couts').textContent = texte;
  }

  function importerPack(fichier) {
    var lecteur = new FileReader();
    lecteur.onload = function () {
      var pack = null;
      try {
        pack = JSON.parse(lecteur.result);
      } catch (e) {
        afficherMessageCouts('Import refusé : fichier JSON illisible (' + ((e && e.message) || String(e)) + ').');
        return;
      }
      var resultat = OETB.CoutsVivants.importerEtAppliquer(pack, OETB.DONNEES.catalogue_demo, OETB.DONNEES.couts_demo);
      if (!resultat.ok) {
        afficherMessageCouts('Import refusé : ' + resultat.erreurs.join(' '));
      } else if (resultat.mode === 'HERITAGE') {
        afficherMessageCouts('Pack d\'héritage reconnu et archivé (' + resultat.heritage.length + ' valeurs, non appliquées) : ' + resultat.nom + '.');
      } else {
        afficherMessageCouts('Pack appliqué : ' + resultat.nom + ' — ' + resultat.appliques.length + ' prix remplacés' + (resultat.quarantaine.length > 0 ? ', ' + resultat.quarantaine.length + ' entrée(s) en quarantaine.' : '.'));
      }
      recalculer(etat.entrees);
    };
    lecteur.onerror = function () {
      afficherMessageCouts('Import refusé : lecture du fichier impossible.');
    };
    lecteur.readAsText(fichier);
  }

  function reinitialiserCouts() {
    OETB.CoutsVivants.reinitialiser();
    afficherMessageCouts('Base de coûts réinitialisée : retour à la base canonique DEMO.');
    recalculer(etat.entrees);
  }

  /* ─── Packs de règles vivants (v0.5.6, EX-14) ─── */
  function afficherMessageRegles(texte) {
    document.getElementById('message-regles').textContent = texte;
  }

  function importerPackRegles(fichier) {
    var lecteur = new FileReader();
    lecteur.onload = function () {
      var pack = null;
      try {
        pack = JSON.parse(lecteur.result);
      } catch (e) {
        afficherMessageRegles('Import refusé : fichier JSON illisible (' + ((e && e.message) || String(e)) + ').');
        return;
      }
      var resultat = OETB.ReglesVivantes.importerEtAppliquer(pack, OETB.DONNEES.pack_regles_demo);
      if (!resultat.ok) {
        afficherMessageRegles('Import refusé : ' + resultat.erreurs.join(' '));
      } else {
        afficherMessageRegles('Pack de règles appliqué : ' + resultat.nom + ' — ' + resultat.appliquees.length + ' règle(s) appliquée(s)' + (resultat.quarantaine.length > 0 ? ', ' + resultat.quarantaine.length + ' en quarantaine (voir vue Règles).' : '.'));
      }
      recalculer(etat.entrees);
    };
    lecteur.onerror = function () {
      afficherMessageRegles('Import refusé : lecture du fichier impossible.');
    };
    lecteur.readAsText(fichier);
  }

  function reinitialiserRegles() {
    OETB.ReglesVivantes.reinitialiser();
    afficherMessageRegles('Packs de règles réinitialisés : retour au pack canonique DEMO.');
    recalculer(etat.entrees);
  }

  function basculerModeAvance() {
    etat.modeAvance = !etat.modeAvance;
    document.getElementById('btn-mode').textContent = etat.modeAvance ? 'Mode simple' : 'Mode avancé';
    rendre();
  }

  function demarrer() {
    installerOnglets();
    document.getElementById('pied-version').textContent = 'v' + OETB.Modele.VERSION_MOTEUR;
    document.getElementById('btn-export').addEventListener('click', exporter);
    document.getElementById('btn-mode').addEventListener('click', basculerModeAvance);
    document.getElementById('input-pack').addEventListener('change', function (ev) {
      if (ev.target.files && ev.target.files.length > 0) { importerPack(ev.target.files[0]); }
      ev.target.value = '';
    });
    document.getElementById('btn-reset-couts').addEventListener('click', reinitialiserCouts);
    document.getElementById('input-pack-regles').addEventListener('change', function (ev) {
      if (ev.target.files && ev.target.files.length > 0) { importerPackRegles(ev.target.files[0]); }
      ev.target.value = '';
    });
    document.getElementById('btn-reset-regles').addEventListener('click', reinitialiserRegles);
    recalculer(presetParDefaut());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', demarrer);
  } else {
    demarrer();
  }
})(typeof window !== 'undefined' ? window : globalThis);
