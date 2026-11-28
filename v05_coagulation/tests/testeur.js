(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};

  var cas = [];

  function cas_(nom, fn) {
    cas.push({ nom: nom, fn: fn });
  }

  function erreur(message) {
    throw new Error(message);
  }

  function vrai(condition, message) {
    if (!condition) { throw new Error(message || 'Condition attendue vraie'); }
  }

  function egal(a, b, message) {
    if (a !== b) {
      throw new Error((message || 'égalité') + ' : attendu ' + JSON.stringify(b) + ', reçu ' + JSON.stringify(a));
    }
  }

  function proche(a, b, tol, message) {
    if (Math.abs(a - b) > (tol || 0.001)) {
      throw new Error((message || 'proximité') + ' : attendu ≈ ' + b + ', reçu ' + a);
    }
  }

  function leve(fn, sousChaine, message) {
    var attrape = false;
    var messageErreur = null;
    try { fn(); } catch (e) {
      attrape = true;
      messageErreur = (e && e.message) || String(e);
    }
    if (!attrape) {
      throw new Error((message || 'exception attendue') + ' : aucune exception levée');
    }
    if (sousChaine && messageErreur.indexOf(sousChaine) === -1) {
      throw new Error((message || 'exception attendue') + ' : message « ' + messageErreur + ' » ne contient pas « ' + sousChaine + ' »');
    }
  }

  function lanceTout() {
    var reussis = 0;
    var echecs = [];
    for (var i = 0; i < cas.length; i++) {
      try {
        cas[i].fn();
        reussis++;
      } catch (e) {
        echecs.push({ nom: cas[i].nom, message: (e && e.message) || String(e) });
      }
    }
    return { total: cas.length, reussis: reussis, echecs: echecs };
  }

  OETB.Testeur = {
    cas: cas_,
    vrai: vrai,
    egal: egal,
    proche: proche,
    leve: leve,
    erreur: erreur,
    lanceTout: lanceTout,
    nombreCas: function () { return cas.length; }
  };
})(typeof window !== 'undefined' ? window : globalThis);
