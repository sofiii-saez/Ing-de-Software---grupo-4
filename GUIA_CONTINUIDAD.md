# Guía de continuidad (v0.1.0)

Este documento está dirigido a la persona o equipo que continúe con el desarrollo y la operación del Asistente Virtual de Trámites y Servicios Municipales de Peñalolén tras el cierre del proyecto del Grupo 4 (TICS331, UAI).

Las instrucciones de instalación, ejecución de pruebas y actualización de la base de preguntas se encuentran en el [README](README.md). Esta guía complementa esa información con el estado de la versión entregada, el ambiente pre productivo, el flujo para continuar el desarrollo, los requisitos para un piloto y el traspaso de cuentas.

## Estado de la versión v0.1.0

- **Funcionan** las 7 historias del alcance firmado con la Municipalidad (v1.2, 09-11-2026). Las 59 pruebas automáticas pasan.
- **Prueba de aceptación** (40 consultas): exactitud 89,3% (meta 100%, por eso **HU-01 queda pendiente**), cobertura 93,3% (meta ≥ 80%) y 0 respuestas inventadas. Detalle en `pruebas/reporte_aceptacion_con_ia.md`.
- **Pendientes y errores conocidos:** como issues en el [tablero](https://github.com/users/sofiii-saez/projects/5). Los principales:
  - Repetir la prueba de aceptación con todas las consultas pasando por la IA.
  - La verificación de correos toma el punto final de una oración como parte del correo.
  - El modelo de respaldo (`MODEL_RESPALDO`) no estaba disponible para la clave usada.
  - Falta limitar las consultas por usuario.
  - Falta un historial de cambios del panel (riesgo R4).
  - Falta respaldar `data/faqs.json` antes de cada cambio (riesgo R6).
  - Faltan pruebas de seguridad (OWASP ZAP, escaneo de secretos) y una prueba de usabilidad (SUS) con vecinos.

## Ambiente pre productivo (Render)

- **Dirección:** chat en https://ing-de-software-grupo-4.onrender.com/ y panel de administración en https://ing-de-software-grupo-4.onrender.com/admin
- Se despliega solo desde `main` en cada merge. Las variables de `.env` se configuran en Render → *Environment* (sin `PORT`, que lo pone Render).
- Plan gratuito: se apaga tras 15 minutos sin uso y la primera consulta puede tardar hasta un minuto.
- **Los cambios hechos desde el panel se pierden cuando Render se apaga, reinicia o vuelve a desplegar.** Para que un cambio en la base sea permanente, hay que hacerlo en `data/faqs.json` del repositorio y subirlo con un pull request.

## Cómo seguir desarrollando

1. Crear una rama desde `main` actualizada, con un nombre que diga qué se hace (ej.: `fix/verificacion-correos`).
2. Hacer el cambio con sus pruebas en `test/` y correr `npm test`.
3. Abrir un pull request hacia `main`: GitHub Actions corre las pruebas y tiene que quedar en verde.
4. Otra persona lo revisa y aprueba antes del merge. `main` está protegida y no acepta cambios sin revisión.

Si el cambio afecta las respuestas, conviene correr `npm run evaluar` y comparar con el reporte anterior.

## Qué falta para un piloto con vecinos

1. **Técnico:** un servidor municipal con HTTPS y una base que no se pierda al reiniciar. También un plan de IA sin el límite de ~20 consultas diarias. Se puede cambiar de proveedor editando `BASE_URL`, `MODEL` y `API_KEY` en `.env`, sin tocar el código.
2. **Organizacional:** responsables en cada dirección que mantengan la base desde el panel y resuelvan las preguntas repetidas (ver `data/reporte_limpieza.md`), y un usuario por funcionario en vez de uno compartido.
3. **Normativo:** revisar con el área jurídica que enviar consultas a un servicio externo cumpla la ley de protección de datos personales (Ley 21.719).

## Traspaso de cuentas

| Qué | Hoy a nombre de | Qué hacer |
|---|---|---|
| Repositorio | Sofía Sáez (`sofiii-saez`) | Transferirlo a una cuenta de la Municipalidad |
| Clave de Gemini | Constanza Lucero (cuenta personal de Google) | La Municipalidad crea su propia clave y la reemplaza en `.env` y en Render |
| Cuenta de Render | Sofía Sáez (cuenta personal) | Transferir el servicio o desplegarlo de nuevo en una cuenta municipal |
| Usuario del panel | Equipo del proyecto | Crear uno nuevo con `npm run crear-admin` |

**Contraparte municipal:** Edwin Morales, Transformación Digital Municipal, Municipalidad de Peñalolén.
