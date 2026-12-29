import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import type { BeneficiarioSolicitudCatalogo } from "@/modules/solicitudes-pago/solicitudes-pago.types";
import ProveedorForm from "../forms/ProveedorForm";
import NominaIndividualForm from "../forms/NominaIndividualForm";
import ReembolsoForm from "../forms/ReembolsoForm";
import PagoImpuestoForm from "../forms/PagoImpuestoForm";

const estadoBusqueda = vi.hoisted(() => ({ valor: "", aplicado: false }));

// El entorno Node permite renderizar cada formulario con una búsqueda ya escrita.
vi.mock("react", async (importOriginal) => {
  const react = await importOriginal<typeof import("react")>();
  return {
    ...react,
    useState: (inicial: unknown) => {
      if (inicial === "" && !estadoBusqueda.aplicado) {
        estadoBusqueda.aplicado = true;
        return react.useState(estadoBusqueda.valor);
      }
      return react.useState(inicial);
    },
  };
});

const beneficiario = {
  id: "beneficiario-1",
  nombre: "Entidad existente",
  tipo_documento: "CC",
  numero_documento: "12345678",
} as BeneficiarioSolicitudCatalogo;

const props = {
  proyectos: [],
  centrosCostoDisponibles: [],
  beneficiarios: [beneficiario],
  trabajadores: [beneficiario],
  entidadesRecaudadoras: [beneficiario],
  cargandoCatalogos: false,
  guardando: false,
  mensajeExito: "",
  mensajeError: "",
  solicitudEnEdicion: null,
  onProyectoChange: vi.fn(),
  onCrear: vi.fn(async () => {}),
  onLimpiarMensajes: vi.fn(),
  onCancelarEdicion: vi.fn(),
  onBeneficiarioCreado: vi.fn(),
};

for (const [nombre, Formulario] of [
  ["proveedor", ProveedorForm],
  ["nómina individual", NominaIndividualForm],
  ["reembolso", ReembolsoForm],
  ["pago de impuestos", PagoImpuestoForm],
] as const) {
  describe(`Creación contextual en ${nombre}`, () => {
    function renderizar(busqueda: string) {
      estadoBusqueda.valor = busqueda;
      estadoBusqueda.aplicado = false;
      return renderToStaticMarkup(<Formulario {...props} />);
    }

    it.each(["Entidad", "123456"])(
      "permite seleccionar coincidencias de %s sin ofrecer crear",
      (busqueda) => {
        const html = renderizar(busqueda);
        expect(html).toContain("comboboxOption");
        expect(html).not.toContain("comboboxCreateAction");
      },
    );

    it("ofrece crear cuando una búsqueda no tiene coincidencias", () => {
      const html = renderizar("Persona inexistente");
      expect(html).toContain("comboboxCreateAction");
      expect(html).toContain("No se encontraron");
    });

    it.each(["", "   "])("no ofrece crear con búsqueda vacía (%s)", (busqueda) => {
      expect(renderizar(busqueda)).not.toContain("comboboxCreateAction");
    });
  });
}
