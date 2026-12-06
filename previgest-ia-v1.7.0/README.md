# Previgest IA: Observaciones Preventivas

Aplicación web (PWA) de PREVIGEST para registrar observaciones preventivas con fotografía, analizarlas con IA, aprobar informes PDF y hacer seguimiento de medidas.

## Estructura del repositorio

| Ruta | Contenido |
|---|---|
| `/` (raíz) | App web publicada en GitHub Pages: `index.html`, `app.js`, `config.js`, etc. |
| `servidor/Codigo.gs` | Copia del servidor en Google Apps Script. **Se edita aquí y se pega en Apps Script.** |
| `servidor/PROPIEDADES.md` | Lista de las Propiedades del script, sin valores secretos |
| `docs/AMBIENTE-PRUEBAS.md` | Cómo crear y usar el ambiente de pruebas |
| `CHANGELOG.md` | Registro de cambios por versión |

El código no contiene claves ni contraseñas. La clave de Gemini, el valor secreto `PEPPER` y los identificadores de la hoja y la carpeta viven solo en las **Propiedades del script** de Apps Script.

## Cómo publicar una versión

1. Pruebe primero en el ambiente de pruebas (`docs/AMBIENTE-PRUEBAS.md`).
2. Actualice el número de versión en `config.js` (`VERSION`), en `sw.js` (`VERSION_CACHE`) y en `servidor/Codigo.gs` (`VERSION`).
3. Agregue una entrada en `CHANGELOG.md`.
4. Suba los archivos a GitHub y escriba en **Commit message** algo como `v1.7.0: topes de IA y monitoreo` (no deje "Add files via upload").
5. Servidor: pegue `servidor/Codigo.gs` en Apps Script, guarde, y en **Implementar → Gestionar implementaciones** edite la implementación activa con **Nueva versión**. No cree una implementación nueva: cambiaría la dirección.
6. Cree una etiqueta: en GitHub, **Releases → Draft a new release → Choose a tag**, escriba `v1.7.0` y publique.

## Volver a una versión anterior

- **App:** en GitHub, abra la etiqueta anterior (Releases), descargue el código y súbalo de nuevo.
- **Servidor:** en **Implementar → Gestionar implementaciones**, edite la implementación activa y elija la versión anterior en el selector.
