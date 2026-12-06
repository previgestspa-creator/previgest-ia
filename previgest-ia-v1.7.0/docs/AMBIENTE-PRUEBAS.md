# Ambiente de pruebas

Sirve para probar cada versión con datos ficticios antes de que llegue a los usuarios. Usa un servidor, una hoja y una carpeta **separados** de producción.

## Crear el servidor de pruebas (una sola vez)

1. Entre a **script.google.com** con la misma cuenta del servidor real y toque **Nuevo proyecto**. Llámelo "Previgest IA — PRUEBAS".
2. Pegue el contenido de `servidor/Codigo.gs` y guarde.
3. Ejecute la función **instalar**. Crea una hoja y una carpeta nuevas, solo para pruebas.
   - Revise en **Configuración del proyecto → Propiedades del script** que `SPREADSHEET_ID` apunte a la hoja nueva y no a la de producción.
4. En las Propiedades del script, agregue:
   - `GEMINI_API_KEY`. Puede ser la misma clave; tenga en cuenta que comparte la cuota con producción.
   - `AI_AUTORIZADA = SI`.
   - `AI_DAILY_LIMIT = 20`, para no gastar cuota en pruebas.
5. En la hoja nueva, pestaña **Usuarios**, agregue un usuario de prueba con rol `ADMIN` y Activo `SI`. Ejecute **generarClaves** y copie la clave que aparece en el registro de ejecución.
6. Toque **Implementar → Nueva implementación → Aplicación web**. Use la misma configuración que en producción para "Ejecutar como" y "Quién tiene acceso". Copie la dirección que termina en `/exec`.

## Crear la app de pruebas (una sola vez)

1. En GitHub, cree un repositorio nuevo **previgest-ia-pruebas** y suba los mismos archivos de la app.
2. Edite `config.js` en ese repositorio:
   - `API_URL`: la dirección `/exec` del servidor de pruebas.
   - `AMBIENTE: 'pruebas'`.
3. Active **Settings → Pages** (rama `main`, carpeta raíz).
4. Abra `https://previgestspa-creator.github.io/previgest-ia-pruebas/` e ingrese con la clave del paso 5. Arriba debe aparecer el aviso **AMBIENTE DE PRUEBAS**.

El mismo teléfono puede tener las dos apps: sus datos locales no se mezclan.

## Flujo para cada cambio

1. Suba el cambio al servidor y a la app de **pruebas**.
2. Pruebe: inicio de sesión, observación nueva, análisis, PDF, envío y medidas.
3. Si todo funciona, suba exactamente los mismos archivos a producción, manteniendo en producción `config.js` con su `API_URL` real y `AMBIENTE: 'produccion'`.
4. Anote el cambio en `CHANGELOG.md` y cree la etiqueta de versión.

**No use fotos ni datos reales en pruebas.**
