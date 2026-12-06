# Registro de cambios

## v1.7.0 (diciembre 2026)

### Seguridad
- Contraseñas con cifrado más fuerte (formato v2: HMAC-SHA256 con 5.000 repeticiones, configurable en `PASS_ITER`). Las contraseñas antiguas se actualizan solas cuando cada persona vuelve a ingresar. Al actualizarse, se cierran las sesiones abiertas de esa persona en otros equipos.

### Límites
- Topes diarios de análisis con IA por persona (`AI_LIMITE_USUARIO`, 30 por defecto) y por empresa (`AI_LIMITE_EMPRESA`, 80 por defecto), además del tope general (`AI_DAILY_LIMIT`).

### Monitoreo
- Nueva hoja «Errores»: errores internos del servidor, fallas de IA, cuotas agotadas y errores de JavaScript en los teléfonos (máximo 20 por persona cada 6 horas). Las filas de más de 60 días se borran solas.
- Correo diario de estado a las 7:00 (`monitorDiario`), con errores del día anterior, uso de IA y cuota de correo. Se activa al volver a ejecutar `activarAvisos()`.
- Función `medirHash()` para ajustar `PASS_ITER`.

### Ambientes
- `config.js` tiene `AMBIENTE`. Con `'pruebas'`, la app muestra un aviso y guarda sus datos locales aparte de producción.
- El servicio sin conexión (service worker) separa su caché por ambiente.

## v1.6.3
- Logo de la empresa cliente en sus informes, con la firma de PREVIGEST al pie. Las empresas sin logo mantienen el formato anterior.

## v1.6.2
- Las observaciones pendientes quedan asociadas a la persona que las creó. Al cerrar sesión se puede elegir entre borrarlas o conservarlas.
- Se quitó el campo para cambiar la dirección del servidor.
- La contraseña se muestra una sola vez, como temporal.

## v1.6.1
- Versión base auditada en diciembre de 2026.
