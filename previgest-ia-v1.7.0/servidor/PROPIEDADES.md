# Propiedades del script (Apps Script → Configuración del proyecto → Propiedades del script)

Los valores marcados como **secreto** nunca se copian en el código, en GitHub ni en correos.

| Propiedad | Para qué sirve | Valor por defecto |
|---|---|---|
| `PEPPER` | **Secreto.** Valor con que se cifran contraseñas y sesiones. Lo crea `instalar()`. Si cambia, nadie podrá ingresar. | Se genera solo |
| `SPREADSHEET_ID` | Hoja de registro | La crea `instalar()` |
| `ROOT_FOLDER_ID` | Carpeta raíz de informes en Drive | La crea `instalar()` |
| `GEMINI_API_KEY` | **Secreto.** Clave de Google AI Studio | (vacío) |
| `AI_AUTORIZADA` | `SI` para permitir enviar fotos a la IA | `NO` |
| `AI_PROVIDER` | `gemini` u `ollama` | `gemini` |
| `GEMINI_MODELS` | Modelos en orden de preferencia | ver código |
| `AI_DAILY_LIMIT` | Tope diario total de análisis | `200` |
| `AI_LIMITE_USUARIO` | Tope diario por persona (0 = sin tope propio) | `30` |
| `AI_LIMITE_EMPRESA` | Tope diario por empresa (0 = sin tope propio) | `80` |
| `PASS_ITER` | Repeticiones del cifrado de contraseñas (1.000 a 100.000) | `5000` |
| `MONITOREO_SOLO_INCIDENCIAS` | `SI` = correo diario solo cuando hay algo que revisar | `NO` |
| `ALERTAS_CORREO` | Correos de administración, separados por coma | Dueño del script |
| `DEFAULT_RECIPIENT` | Destinatario predeterminado de informes | (vacío) |
| `ALLOWED_RECIPIENT_DOMAINS` | Dominios permitidos para enviar informes | (vacío = todos) |
| `LOGO_FILE_ID` | Logo de Previgest en Drive (si no, se usa el incluido) | (vacío) |
| `TIMEZONE` | Zona horaria | `America/Santiago` |
| `OLLAMA_URL`, `OLLAMA_MODEL`, `OLLAMA_TOKEN` | Solo si se usa Ollama. `OLLAMA_TOKEN` es **secreto** | (vacío) |

Además existen contadores automáticos (`IA_USO_…`, `CORRELATIVO_…`, `AVISOS_ACTIVOS`). No los edite a mano.
