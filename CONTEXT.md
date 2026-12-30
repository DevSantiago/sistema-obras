# CONTEXT.md

# Contexto del proyecto

Este documento explica el contexto funcional y las decisiones arquitectónicas del proyecto.

No reemplaza la documentación técnica.

La documentación ubicada en la raíz del proyecto continúa siendo la fuente oficial de verdad.

Este documento únicamente explica el porqué de muchas decisiones para evitar que un agente proponga cambios que rompan el diseño del sistema.

---

# Punto de reanudación

Última actualización: 2026-12-26.

## Trabajo actual

- HU-2107 se integra a `dev` desde `codex/hu-2107-pruebas-y-estado`.
  Se agregaron 33 pruebas para adjuntos de devolución y pasaron 195 pruebas
  relacionadas en 6 archivos, además del build. HU-2107 queda `EN_PRUEBAS`
  en el backlog local, con validación funcional en navegador y promoción
  a STG pendientes. Los documentos de `docs` permanecen locales.

- HU-2106 integrada y publicada en `dev` (`385b259`) y promovida a `stg`
  mediante `be57b5c`. GitHub Actions aprobó 578 pruebas y publicó la imagen.
  El primer despliegue falló por timeout SSH. El reintento del workflow
  52617802153 terminó exitosamente, incluida la verificación pública de salud.
  STG ya está desplegado; validación funcional manual pendiente.

- HU-2106 se trabajó en `codex/hu-2106-crear-solo-sin-coincidencia`, actualizada desde
  `dev` (`6eb2484`). Los cuatro formularios ofrecen crear beneficiarios solo
  con búsqueda no vacía sin coincidencias. Pruebas focalizadas aprobadas
  (22 tests) y build completado. El usuario confirmó en local la aparición de
  Crear trabajador en nómina individual y reembolso. Promoción autorizada
  a `dev` y `stg`; validación funcional en STG pendiente. HU-2107 sigue
  pendiente en su rama.

- La regla de visibilidad por proyecto y línea de negocio está implementada,
  probada y mergeada en `dev`.
- La devolución de `PROGRAMADA_PAGO` a `DEVUELTA_APROBADOR_1` requiere
  `DEVOLVER_DESDE_PAGOS`. `MARCAR_COMO_PAGADO` se conserva para registrar pagos.
- La migración `20261226100000_add_devolver_desde_pagos_permission` está
  aplicada en la base local.
- Se probó en local la solicitud
  `SOL-PRO-OBRA-VIA URBANA GUAMAL - CARRERA 6-2026-000002`; quedó en
  `DEVUELTA_APROBADOR_1`, con origen `PROGRAMADA_PAGO`.
- Validación local: 556 tests aprobados en 74 archivos y build completado.
- Contradicción #3 trabajada localmente en esta rama: documentación de edición de
  solicitudes conciliada con UI/API; la lista dejó de ofrecer edición para `OTRO_PAGO` y
  nómina grupal en `DEVUELTA_SOLICITANTE`. Prueba focalizada: 12 tests
  aprobados; `npm run build` completado.
- Contradicción #4 trabajada localmente en esta rama: `docs/12-user-roles-flow.md` ahora
  separa pagos, devoluciones, anticipos y préstamos implementados de las
  capacidades financieras que siguen proyectadas.
- Contradicción #5: se quitó `BORRADOR → ANULADA` del diagrama porque anular
  solo aplica a `PENDIENTE_APROBADOR_1`. La eliminación física del borrador
  sigue siendo un requerimiento sin endpoint ni acción en la interfaz; HU-0805
  quedó marcada parcialmente implementada.
- Contradicción #6 trabajada localmente: el ejemplo de filtro del contrato API
  usa ahora `PENDIENTE_APROBADOR_1`; se aclara que `ENVIADA` no es estado de
  solicitud.
- Contradicción #7 trabajada localmente: WhatsApp no está en uso. `docs/08-security.md`
  aclara que las rutas del webhook existen, pero solo procesan eventos si se
  habilita `WHATSAPP_ENABLED`; también documenta sus validaciones condicionales.
- Contradicción #9 trabajada localmente: `docs/09-deployment.md` distingue la
  rama `dev` de los ambientes remotos y ahora refleja despliegue desde `stg` y
  `main` en sus dos secciones repetidas.
- Omisión #10 trabajada localmente: `docs/04-state-machine.md` y
  `docs/12-user-roles-flow.md` nombran el permiso `DEVOLVER_DESDE_PAGOS`, los
  actores y la transición de regreso a `DEVUELTA_APROBADOR_1`.
- Omisión #11 trabajada localmente: la matriz de `docs/06-01-database-model.md`
  ahora incluye las 35 entidades Prisma; los diagramas describen la relación
  muchos-a-muchos de adjuntos en devoluciones.
- Omisión #12 trabajada localmente: `docs/02-business-process.md` distingue la
  tabla única de solicitudes de las vistas de trabajo e historiales separados
  por nivel de aprobación.
- El punto #13 se cerró como fuera de alcance: HU-1905 y la Épica 19 se marcan
  `DESCARTADA` porque WhatsApp no se utilizará. Parte del webhook existe en el
  código, pero no se publicó ni se homologará; la Épica 20 queda como Push
  independiente y HU-2006 se descarta.
- `dev` está en `6adcf1b`; `main` local está actualizado a `c226d1f`.
- Las ramas locales `codex/pagos-soporte-retiro-opcional` y
  `codex/retiro-vincular-pagos` fueron eliminadas. La rama remota
  `codex/pagos-soporte-retiro-opcional` también fue eliminada.
- La rama local `stg` está cuatro commits detrás de `origin/stg`; actualizarla
  antes de integrarle `dev`.

## Flujo acordado

1. Aplicar la migración en local.
2. Probar la funcionalidad en local desde una solicitud real.
3. Integrar la rama de trabajo a `dev`.
4. Promover `dev` a STG y probar allí el merge y la migración.
5. Promover a `main` después de validar STG.

## Estado de contradicciones

Consultar `pendientes.md` para el inventario actualizado: las contradicciones 1
y 2 están mergeadas en `dev`; los cambios 3 a 7 y 9 a 12, más la decisión de
alcance #13, están en el working tree de la rama local `dev`, sin commit ni
push. El hallazgo 5 conserva
pendiente la implementación de eliminación física de borradores; el hallazgo 8
necesita corrección o conciliación documental; los puntos de backlog 14 y 15 requieren
homologación. La promoción a STG y `main` también está pendiente.

## Cuidado con el workspace

Al último chequeo seguían presentes cambios ajenos a esta tarea: archivos
borrados (`CLAUDE.md`, `CURRENT_SPRINT.MD` y
`Cotizacion_Infraestructura_Hostinger_GCP.docx`) y elementos sin seguimiento
(`.Rhistory` y varios directorios bajo `outputs/`). No incluirlos en commits ni
eliminarlos como parte de esta tarea.

---

# Objetivo del sistema

El sistema administra el ciclo completo de una solicitud de pago dentro de empresas de ingeniería, interventoría y construcción.

No es un ERP.

No es un software contable.

No pretende reemplazar sistemas financieros.

Su responsabilidad consiste en controlar el flujo documental y financiero previo al pago y registrar posteriormente los movimientos que afectan el fondo del proyecto.

---

# Filosofía del sistema

Las solicitudes son el eje central del ciclo de pagos.

Los pagos, retiros y consignaciones nacen de solicitudes previamente
aprobadas. Los anticipos y préstamos son operaciones financieras
independientes que permiten financiar el fondo general de un proyecto base;
no se asocian directamente a una solicitud ni a un centro de costo. La
imputación por centro ocurre posteriormente, cuando esos recursos se utilizan
en pagos.

---

# Proyecto Base

El concepto más importante del sistema es el Proyecto Base.

Un Proyecto Base representa un contrato o proyecto principal.

El Proyecto Base posee:

- un fondo general;
- uno o varios centros de costo.

Nunca existen fondos independientes por centro de costo.

Siempre existe un único fondo por Proyecto Base.

---

# Fondo General

El dinero pertenece al Proyecto Base.

Los centros de costo únicamente indican dónde se ejecutó el gasto.

Nunca administran dinero independiente.

Cuando una solicitud se paga:

- el dinero sale del fondo general;
- el movimiento queda imputado al centro de costo correspondiente.

---

# Centros de costo

Los centros representan unidades operativas.

Actualmente existen cuatro variantes:

- PRO-OBRA
- OBRA
- PRO-INT
- INT

No representan proyectos distintos.

Representan fases distintas dentro de una línea de negocio.

---

# Líneas de negocio

Existen únicamente dos líneas:

- OBRA
- INTERVENTORIA

Cada línea posee dos fases:

OBRA

- PRO-OBRA
- OBRA

INTERVENTORIA

- PRO-INT
- INT

---

# Estados de las solicitudes

Las solicitudes siguen una máquina de estados estricta.

Nunca modificar el flujo sin actualizar toda la documentación.

Los cambios de estado siempre deben ser realizados desde el backend.

Nunca confiar en estados enviados por el frontend.

---

# Número de solicitud

El UUID identifica internamente la solicitud.

El número oficial de solicitud identifica el documento.

No son el mismo concepto.

El número oficial únicamente se genera cuando el solicitante envía la solicitud a aprobación.

Los borradores no poseen número oficial.

---

# UUID

Todas las relaciones internas utilizan UUID.

Los consecutivos visibles existen únicamente para usuarios.

Nunca utilizar el consecutivo como llave técnica.

---

# Reserva presupuestal

La aprobación reserva presupuesto.

No descuenta dinero.

El dinero únicamente se descuenta cuando la solicitud es marcada como pagada.

---

# Pagos

El módulo Pagos no aprueba solicitudes.

El módulo Pagos únicamente ejecuta solicitudes previamente aprobadas.

No existe programación de pagos.

Las solicitudes llegan al módulo en estado:

PROGRAMADA_PAGO

Después del pago pasan a:

PAGADA

---

# Movimientos financieros

Todo movimiento financiero debe ser trazable.

Nunca modificar un saldo directamente.

Todo cambio de saldo debe producir un movimiento financiero.

Los movimientos constituyen el historial financiero oficial.

---

# Transacciones

Toda operación que afecte dinero debe ejecutarse dentro de una transacción de base de datos.

Nunca actualizar saldos fuera de una transacción.

---

# Auditoría

La auditoría registra lo ocurrido.

Nunca reemplaza el estado actual.

Nunca debe utilizarse como fuente principal de datos.

---

# Adjuntos

Los adjuntos representan evidencia documental.

Los archivos físicos podrán almacenarse posteriormente en un bucket.

La base de datos únicamente conserva metadatos y referencias.

Nunca depender del almacenamiento local como diseño definitivo.

---

# Backend primero

El proyecto se desarrolla por módulos completos.

Cada módulo sigue este orden:

1. Backend.
2. Pruebas técnicas.
3. Frontend.
4. Integración.
5. Validación funcional.
6. Documentación.

No comenzar un nuevo módulo sin cerrar el anterior.

---

# Consistencia

La consistencia del proyecto es más importante que la optimización.

Si existe un patrón implementado en otro módulo, reutilizarlo.

No introducir nuevos estilos de implementación si ya existe uno equivalente.

---

# Decisiones de arquitectura

Las decisiones importantes ya fueron tomadas.

No proponer cambios de arquitectura durante el desarrollo de historias de usuario.

Si una mejora requiere modificar la arquitectura:

- documentarla;
- no implementarla sin autorización.

---

# Fuente de verdad

Cuando exista conflicto entre documentos:

1. Documentación funcional.
2. Modelo de datos.
3. Contratos API.
4. Código existente.

Nunca asumir comportamientos no documentados.

Si una regla de negocio no está clara, detener el desarrollo y solicitar aclaración en lugar de inferir un comportamiento.

---ler

# Cómo tomar decisiones

Cuando existan varias implementaciones técnicamente válidas:

1. Elegir la que reutilice más código existente.
2. Elegir la que modifique menos archivos.
3. Elegir la que mantenga el mismo patrón utilizado en módulos anteriores.
4. Evitar introducir nuevas abstracciones.
5. Evitar crear nuevas dependencias.
6. Priorizar la simplicidad y la consistencia sobre la elegancia.

Si existe incertidumbre sobre una regla de negocio, no asumir una respuesta. Detener la implementación y solicitar aclaración.
