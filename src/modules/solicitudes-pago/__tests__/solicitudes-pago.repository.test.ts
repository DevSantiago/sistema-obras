import { beforeEach, describe, expect, it, vi } from "vitest";

const prismaMock = vi.hoisted(() => ({
  accesos_usuario_proyecto: { findMany: vi.fn() },
  solicitudes_pago: { findMany: vi.fn() },
}));

vi.mock("@/lib/prisma", () => ({ prisma: prismaMock }));

import {
  listarSolicitudesPagoRepository,
  listarSolicitudesAprobadasPorUsuarioRepository,
} from "../solicitudes-pago.repository";

const visibilidad = {
  consultar_todas: false,
  usuario_id: "usuario-1",
  incluir_propias: true,
  incluir_proyectos_asignados: true,
  estados_flujo: ["PENDIENTE_APROBADOR_1" as const],
};

describe("solicitudes-pago.repository - alcance de consulta", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    prismaMock.accesos_usuario_proyecto.findMany.mockResolvedValue([]);
    prismaMock.solicitudes_pago.findMany.mockResolvedValue([]);
  });

  it("limita las propias a borradores y conserva cada pareja proyecto y línea", async () => {
    prismaMock.accesos_usuario_proyecto.findMany.mockResolvedValue([
      { proyecto_base_id: "proyecto-1", linea_negocio: "OBRA" },
      { proyecto_base_id: "proyecto-2", linea_negocio: "INTERVENTORIA" },
    ]);

    await listarSolicitudesPagoRepository({ visibilidad });

    expect(prismaMock.accesos_usuario_proyecto.findMany).toHaveBeenCalledWith({
      where: { usuario_id: "usuario-1", activo: true },
      select: { proyecto_base_id: true, linea_negocio: true },
    });
    expect(prismaMock.solicitudes_pago.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {
          AND: [{}, { OR: [
            { estado_actual: "BORRADOR", creado_por: "usuario-1" },
            { estado_actual: { not: "BORRADOR" }, OR: [
              { proyecto_base_id: "proyecto-1", centro_costo: { linea_negocio: "OBRA" } },
              { proyecto_base_id: "proyecto-2", centro_costo: { linea_negocio: "INTERVENTORIA" } },
            ] },
          ] }],
        },
      }),
    );
  });

  it("sin accesos no permite enviadas propias ni acceso solo por estado", async () => {
    await listarSolicitudesPagoRepository({ visibilidad });

    expect(prismaMock.solicitudes_pago.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { AND: [{}, { OR: [
          { estado_actual: "BORRADOR", creado_por: "usuario-1" },
          { estado_actual: { not: "BORRADOR" }, OR: [] },
        ] }] },
      }),
    );
  });

  it("conserva los filtros del administrador sin exigir accesos", async () => {
    await listarSolicitudesPagoRepository({
      filters: { estado_actual: "BORRADOR" },
      visibilidad: { ...visibilidad, consultar_todas: true },
    });

    expect(prismaMock.accesos_usuario_proyecto.findMany).not.toHaveBeenCalled();
    expect(prismaMock.solicitudes_pago.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { estado_actual: "BORRADOR" } }),
    );
  });

  it.each([1, 2] as const)("el historial de nivel %s exige accesos vigentes", async (nivel) => {
    await listarSolicitudesAprobadasPorUsuarioRepository({ nivel, usuario_id: "usuario-1" });

    expect(prismaMock.solicitudes_pago.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: {
        [nivel === 1 ? "aprobado_1_por" : "aprobado_2_por"]: "usuario-1",
        estado_actual: { not: "BORRADOR" },
        OR: [],
      } }),
    );
  });
});
