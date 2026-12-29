INSERT INTO "permisos" (
  "id", "codigo", "nombre", "descripcion", "activo", "creado_en", "actualizado_en"
)
VALUES (
  gen_random_uuid(),
  'DEVOLVER_DESDE_PAGOS',
  'Devolver desde Pagos',
  'Permite devolver solicitudes programadas para pago a Aprobación nivel 1.',
  TRUE,
  NOW(),
  NOW()
)
ON CONFLICT ("codigo") DO UPDATE SET
  "nombre" = EXCLUDED."nombre",
  "descripcion" = EXCLUDED."descripcion",
  "activo" = TRUE,
  "actualizado_en" = NOW();

INSERT INTO "roles_permisos" ("id", "rol_id", "permiso_id", "creado_en")
SELECT gen_random_uuid(), r."id", p."id", NOW()
FROM "roles" r
CROSS JOIN "permisos" p
WHERE r."nombre" IN ('ADMINISTRADOR', 'AUXILIAR_CONTABLE', 'PAGOS')
  AND p."codigo" = 'DEVOLVER_DESDE_PAGOS'
ON CONFLICT ("rol_id", "permiso_id") DO NOTHING;
