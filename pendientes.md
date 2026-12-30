# Seguimiento de contradicciones y discrepancias

Fecha de actualización: **2026-12-26**.

El inventario distingue contradicciones funcionales confirmadas, omisiones de
documentación y estados de backlog que aún requieren homologación. Una
implementación puede estar resuelta en `dev` y seguir pendiente de promoción.

## Contradicciones funcionales confirmadas

| # | Hallazgo | Evidencia / decisión | Estado |
|---|---|---|---|
| 1 | La visibilidad de solicitudes difería entre borradores, solicitudes enviadas y acceso por línea de negocio. | Borradores visibles para su creador y Administrador. Las solicitudes enviadas requieren acceso activo al proyecto y a su línea; el acceso a una línea no concede acceso a la otra. Se actualizaron código, pruebas y documentación. | **Resuelta en `dev`**. STG y `main` pendientes. |
| 2 | La devolución desde Pagos de `PROGRAMADA_PAGO` no estaba definida consistentemente y se confundía con `MARCAR_COMO_PAGADO`. | Se agregó `DEVOLVER_DESDE_PAGOS` para volver a `DEVUELTA_APROBADOR_1`. `MARCAR_COMO_PAGADO` permanece para registrar pagos. | **Resuelta en `dev`**. Migración y prueba funcional local completadas. STG y `main` pendientes. |
| 3 | `docs/01-product-vision.md` y `docs/02-business-process.md` describían como no implementada la edición; además, la lista permitía abrir edición para tipos o estados que el formulario/servicio no soportan. | Se alinearon visión, proceso y contrato API; la UI ahora oculta edición para `OTRO_PAGO` y nómina grupal en `DEVUELTA_SOLICITANTE`. Se documentaron los tipos editables, permisos y límites de adjuntos. | **Cambio local en rama `dev`; sin commit ni push.** |
| 4 | `docs/12-user-roles-flow.md` marcaba como proyectado todo el flujo de Auxiliar Contable y decía que no participa en pagos a beneficiarios. `docs/03-roles-permissions.md`, seed y servicio sí permiten registrar pagos con `MARCAR_COMO_PAGADO`. | Se documentaron como implementados el registro de pagos con `MARCAR_COMO_PAGADO`, las devoluciones con `DEVOLVER_DESDE_PAGOS`, anticipos y préstamos; cargos financieros y consulta consolidada permanecen proyectados. | **Cambio local en rama `dev`; sin commit ni push.** |
| 5 | El diagrama permitía `BORRADOR → ANULADA`, aunque la anulación del servicio solo admite `PENDIENTE_APROBADOR_1`; las reglas describen eliminación física para borradores. | Se quitó del diagrama la transición incorrecta y se aclaró que eliminar borradores es una regla pendiente de implementación: no existe endpoint ni acción en la interfaz. HU-0805 ahora refleja ese faltante. | **Contradicción documental resuelta; eliminación física de borradores pendiente de implementación.** |
| 6 | `docs/07-api-contract.md` usaba `estado_actual=ENVIADA` como ejemplo, pero `ENVIADA` no es un estado de la solicitud. | El ejemplo ahora usa `PENDIENTE_APROBADOR_1`, estado válido que representa una solicitud enviada al flujo de aprobación; se aclaró que `ENVIADA` no es un estado. | **Cambio local en rama `dev`; sin commit ni push.** |
| 7 | `docs/08-security.md` limitaba los endpoints públicos a autenticación y salud, pero el código contiene un webhook de WhatsApp sin sesión de usuario. WhatsApp no está en uso actualmente. | Se aclaró que la integración está inactiva en la operación actual; las rutas solo procesan eventos cuando `WHATSAPP_ENABLED=true`. Si se activa, GET valida `WHATSAPP_VERIFY_TOKEN` y POST valida HMAC-SHA256 con `WHATSAPP_APP_SECRET`, con límite de 1 MB. | **Cambio local en rama `dev`; sin commit ni push.** |
| 8 | `docs/05-architecture.md` afirma que los servicios reciben dependencias mediante Dependency Injection. | Los servicios actuales importan repositorios directamente; no hay contenedor ni inyección de dependencias en el código. Alinear la descripción arquitectónica con el patrón real o registrar una decisión explícita de introducir DI. | **Pendiente de decisión arquitectónica/documental.** |
| 9 | `docs/09-deployment.md` describía `dev` como ambiente remoto con despliegue continuo y en otra sección decía que no existe un `dev` remoto. | Se aclaró en las dos secciones repetidas que `dev` es rama de integración sin ambiente remoto; desarrollo y validación inicial son locales, y el workflow despliega desde `stg` y `main`. Se corrigieron ambos diagramas. | **Cambio local en rama `dev`; sin commit ni push.** |

## Omisiones y discrepancias documentales

| # | Hallazgo | Evidencia / acción | Estado |
|---|---|---|---|
| 10 | La regla `DEVOLVER_DESDE_PAGOS` no estaba especificada en el diagrama de `docs/04/state-machine.md` ni en el flujo por rol de `docs/12-user-roles-flow.md`. | Se añadió el permiso, los roles `PAGOS` y `AUXILIAR_CONTABLE`, la excepción del `ADMINISTRADOR`, el motivo obligatorio y el destino `DEVUELTA_APROBADOR_1`; se alineó el contrato API con el servicio. | **Cambio local en rama `dev`; sin commit ni push.** |
| 11 | La tabla “Entidades implementadas” de `docs/06-01-database-model.md` omitía `pagos_nomina_grupal`, `devoluciones_solicitud_pago`, `devoluciones_solicitud_pago_adjuntos` y `anulaciones_solicitud_pago`. | Se completó el inventario contra Prisma y se documentó la relación muchos-a-muchos entre devoluciones y adjuntos en los diagramas general, de solicitudes y de gestión documental. | **Cambio local en rama `dev`; sin commit ni push.** |
| 12 | `docs/02-business-process.md` decía que no existen bandejas independientes por rol, aunque describe historiales separados y la UI/API tienen vistas y consultas propias para nivel 1 y nivel 2. | Se aclaró que existe una sola fuente de datos (`solicitudes_pago`) y vistas de trabajo separadas por nivel y para Pagos, con consultas por estado y acciones autorizadas. Los historiales son listas separadas por usuario y nivel, pero sus filas siguen referenciando la solicitud original. | **Cambio local en rama `dev`; sin commit ni push.** |

## Estados de backlog

El punto 13 registra una historia descartada por decisión de producto. Los
puntos 14 y 15 requieren validar criterios antes de cambiar el estado del
backlog; no se consideran contradicciones confirmadas todavía.

| # | Punto | Evidencia por revisar | Estado |
|---|---|---|---|
| 13 | HU-1905 quedó en desarrollo, aunque parte del webhook se implementó en código. WhatsApp no se utilizará y esa integración no se publicó. | Se marcó HU-1905 y la Épica 19 como `DESCARTADA`; la Épica 20 queda como Push independiente y HU-2006 también se descarta. No se requiere homologación en STG. | **Cerrada: fuera de alcance; implementación parcial no publicada.** |
| 14 | HU-2106 ofrecía crear beneficiarios incluso con coincidencias en la búsqueda. | Se retiró la acción de crear cuando hay coincidencias en proveedor, nómina individual, reembolso e impuestos. Las búsquedas vacías o con espacios tampoco ofrecen crear. Pruebas focalizadas aprobadas. | **Implementada en `codex/hu-2106-crear-solo-sin-coincidencia`. 22 pruebas y build aprobados, prueba local de trabajadores confirmada por el usuario. Publicada en `dev` (`385b259`) y mergeada a `stg` (`be57b5c`). CI aprobó 578 pruebas y build. Despliegue STG completado en el reintento del workflow 52617802153, con salud pública verificada. Validación funcional STG pendiente.** |
| 15 | HU-2107 carecía de estado explícito y cobertura completa de límites y asociación de soportes. | Se agregaron 33 pruebas de servicio y repositorio. Pasaron 195 pruebas relacionadas en 6 archivos. Se registró `EN_PRUEBAS` en el backlog local. | **Integrada a `dev` desde `codex/hu-2107-pruebas-y-estado`. Validación funcional en navegador y promoción a STG pendientes.** |

## Otros pendientes

- Implementar la eliminación física de borradores pendiente en el hallazgo 5;
  resolver la discrepancia 8; validar los puntos de backlog 14 y 15.
- **Promoción a STG:** actualizar la rama local desde `origin/stg`, integrar el
  `dev` actual y validar allí migración y flujo de devolución. Después de la
  validación en STG, promover a `main`.
- Registrar aquí otros pendientes que no sean contradicciones, con estado y
  siguiente paso.

## Validación local de la contradicción 2

- Solicitud usada: `SOL-PRO-OBRA-VIA URBANA GUAMAL - CARRERA 6-2026-000002`.
- Transición confirmada: `PROGRAMADA_PAGO` → `DEVUELTA_APROBADOR_1`.
- Tests: 74 archivos, 556 tests aprobados.
- Build: `npm run build` completado sin errores.
