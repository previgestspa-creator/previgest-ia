/*
 * Configuración pública de la aplicación (no contiene secretos).
 * API_URL: dirección /exec de la implementación web de Apps Script.
 * Por sí sola no da acceso: cada persona debe ingresar con su usuario y contraseña.
 */
window.PREVIGEST_CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbzBXN8Qry1rGheKf_1nLwt8K0mson0h0IkH-yTPFJCwwHnFtMAiR0NFrF3Xmx8jZbWhkA/exec',
  VERSION: '1.7.0',
  // 'produccion' en el sitio oficial. En una copia de pruebas use 'pruebas': la app muestra un aviso
  // y guarda sus datos locales aparte, para no mezclarlos con los de producción en el mismo teléfono.
  AMBIENTE: 'produccion'
};
