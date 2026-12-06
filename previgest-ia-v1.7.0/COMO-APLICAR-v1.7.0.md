# Cómo aplicar la versión 1.7.0

Esta versión incluye todo lo anterior: correcciones de la auditoría (1.6.2) y logo del cliente (1.6.3). Hoy está publicada la 1.6.1.

## Paso 0: revise que la hoja y las carpetas no estén compartidas (punto 1)

Entre a Google Drive con la cuenta dueña de la app (la que ejecuta Apps Script).

1. Busque la hoja **"Previgest IA — Registro de observaciones"**. Ábrala y toque **Compartir**.
   - Solo debe aparecer usted como propietario.
   - En "Acceso general" debe decir **Restringido**.
2. Repita con la carpeta **"Previgest IA — Informes"** y con alguna subcarpeta de empresa.
3. Si alguien más tiene acceso, quíteselo. La app no lo necesita, porque el servidor trabaja con la cuenta dueña.

## Paso 1: servidor

1. Ingrese a **Extensiones → Apps Script**, abra `Código.gs`, borre todo y pegue `servidor/Codigo.gs`. Guarde.
2. **Implementar → Gestionar implementaciones →** lápiz de la implementación activa **→ Versión: Nueva versión → Implementar.**
3. En el editor, elija la función **activarAvisos** y toque **Ejecutar**. Esto agrega el correo diario de monitoreo a las 7:00, sin cambiar los avisos que ya tenía.
4. Elija **medirHash** y toque **Ejecutar**. El registro le dirá si el valor de `PASS_ITER` (5.000) es adecuado:
   - Si tarda más de 1,5 segundos, baje `PASS_ITER` en las Propiedades del script.
   - Si tarda menos de 0,3 segundos, puede subirlo.
5. Opcional: cambie en las Propiedades del script los topes `AI_LIMITE_USUARIO` (30) y `AI_LIMITE_EMPRESA` (80). Sin cambiarlos, rigen esos valores.

## Paso 2: app web (punto 2)

1. Pida a los usuarios que envíen sus observaciones pendientes.
2. En GitHub, repositorio **previgest-ia**: **Add file → Upload files**. Arrastre **todo el contenido** de esta carpeta: app, `servidor/`, `docs/`, `README.md` y `CHANGELOG.md`.
3. En **Commit message** escriba `v1.7.0: topes de IA, monitoreo, contraseñas v2 y logo del cliente`. Toque **Commit changes**.
4. Cree la etiqueta: **Releases → Draft a new release → Choose a tag**, escriba `v1.7.0` y publique.
5. En la app, Configuración debe mostrar **v1.7.0**.

## Qué notarán los usuarios

- **Primer ingreso:** su contraseña se re-cifra con el formato nuevo, sin que tengan que hacer nada. Por eso, **se cerrará su sesión en los otros teléfonos donde la tenían abierta** y deberán ingresar de nuevo ahí.
- **Topes de IA:** si una persona o una empresa llega a su tope diario, la observación queda pendiente y se analiza al día siguiente.

## Ambiente de pruebas (punto 3)

Siga `docs/AMBIENTE-PRUEBAS.md`. Se crea una sola vez y desde entonces cada cambio se prueba ahí antes de llegar a los usuarios.

## Monitor externo de disponibilidad (opcional)

Para recibir un aviso si el servidor deja de responder, use un servicio gratuito de monitoreo web (por ejemplo, UptimeRobot). Configúrelo para revisar la dirección `/exec` de su servidor (la de `config.js`) cada 5 a 15 minutos. Esa dirección responde un estado simple, sin datos.

## Si algo falla

- **Servidor:** en **Gestionar implementaciones**, vuelva a la versión anterior.
- **App:** suba de nuevo los archivos de la versión anterior.
- Revise la hoja **Errores** del registro: ahí queda anotado qué falló.
