/*
 * Almacenamiento local de observaciones pendientes (IndexedDB).
 * Una observación solo se elimina de aquí cuando el servidor confirma que la guardó.
 */
(function () {
  'use strict';
  var AMB = (window.PREVIGEST_CONFIG && PREVIGEST_CONFIG.AMBIENTE) || 'produccion';
  var NOMBRE = 'previgest-ia' + (AMB === 'produccion' ? '' : '-' + String(AMB).replace(/[^a-z0-9]/gi, '')), VERSION = 1, STORE = 'observaciones';
  var dbp = null;

  function abrir() {
    if (dbp) return dbp;
    dbp = new Promise(function (ok, mal) {
      var req = indexedDB.open(NOMBRE, VERSION);
      req.onupgradeneeded = function () {
        var db = req.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' });
      };
      req.onsuccess = function () { ok(req.result); };
      req.onerror = function () { mal(req.error); };
    });
    return dbp;
  }

  function tx(modo, fn) {
    return abrir().then(function (db) {
      return new Promise(function (ok, mal) {
        var t = db.transaction(STORE, modo);
        var s = t.objectStore(STORE);
        var r = fn(s);
        t.oncomplete = function () { ok(r && 'result' in r ? r.result : undefined); };
        t.onerror = function () { mal(t.error); };
        t.onabort = function () { mal(t.error); };
      });
    });
  }

  /**
   * Usuario con sesión activa. Sin sesión no se muestra ninguna observación local:
   * cada registro pertenece al usuario que lo creó (H-01, auditoría dic-2026).
   */
  function usuarioActivo() {
    var c = window.App ? App.config() : {};
    return c.token && c.usuario ? c.usuario : '';
  }
  function esDelUsuario(o, u) { return !!(o && u && o.usuario === u); }

  window.DB = {
    guardar: function (obs) {
      if (!obs.usuario) obs.usuario = usuarioActivo();
      if (!obs.usuario) return Promise.reject(new Error('Inicie sesión para guardar observaciones.'));
      obs.actualizado = new Date().toISOString();
      return tx('readwrite', function (s) { return s.put(obs); });
    },
    obtener: function (id) {
      var u = usuarioActivo();
      return tx('readonly', function (s) { return s.get(id); }).then(function (o) { return esDelUsuario(o, u) ? o : undefined; });
    },
    todas: function () {
      var u = usuarioActivo();
      return tx('readonly', function (s) { return s.getAll(); }).then(function (l) {
        return (l || []).filter(function (o) { return esDelUsuario(o, u); })
          .sort(function (a, b) { return a.creado < b.creado ? 1 : -1; });
      });
    },
    /** Asigna al usuario indicado los registros creados antes de esta versión (sin dueño). */
    asignarSinDueno: function (usuario) {
      if (!usuario) return Promise.resolve(0);
      return tx('readonly', function (s) { return s.getAll(); }).then(function (l) {
        var sin = (l || []).filter(function (o) { return !o.usuario; });
        if (!sin.length) return 0;
        return tx('readwrite', function (s) { sin.forEach(function (o) { o.usuario = usuario; s.put(o); }); }).then(function () { return sin.length; });
      });
    },
    /** Elimina todas las observaciones locales del usuario indicado. */
    eliminarDeUsuario: function (usuario) {
      return tx('readonly', function (s) { return s.getAll(); }).then(function (l) {
        var suyas = (l || []).filter(function (o) { return esDelUsuario(o, usuario); });
        if (!suyas.length) return 0;
        return tx('readwrite', function (s) { suyas.forEach(function (o) { s.delete(o.id); }); }).then(function () { return suyas.length; });
      });
    },
    eliminar: function (id) { return tx('readwrite', function (s) { return s.delete(id); }); },
    vaciar: function () { return tx('readwrite', function (s) { return s.clear(); }); }
  };
})();
