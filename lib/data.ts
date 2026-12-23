import propertiesData from "@/data/properties.json";
import agentsData from "@/data/agents.json";
import type { Agent, Property, PropertyFilters, SortOption } from "@/lib/types";
import { slugify } from "@/lib/slug";

/**
 * Capa de acceso a datos. Hoy lee del JSON estático; el día que se migre
 * a Supabase, solo hay que reescribir estas funciones (misma firma) para
 * que consulten la base en lugar del archivo.
 */

const properties = propertiesData as Property[];
const agents = agentsData as Agent[];

export async function getAgentById(agentId: string): Promise<Agent | undefined> {
  return agents.find((a) => a.id === agentId);
}

export async function getAllProperties(): Promise<Property[]> {
  return properties;
}

/** Propiedades que se muestran en listados públicos: excluye las vendidas. */
export async function getActiveProperties(): Promise<Property[]> {
  return properties.filter((p) => p.status !== "vendida");
}

export async function getFeaturedProperties(): Promise<Property[]> {
  return properties.filter((p) => p.featured && p.status !== "vendida");
}

export async function getPropertyBySlug(
  slug: string
): Promise<Property | undefined> {
  return properties.find((p) => p.slug === slug);
}

export async function getSimilarProperties(
  property: Property,
  limit = 3
): Promise<Property[]> {
  return properties
    .filter(
      (p) =>
        p.id !== property.id &&
        p.status !== "vendida" &&
        (p.type === property.type ||
          p.location.neighborhood === property.location.neighborhood)
    )
    .slice(0, limit);
}

export async function getFilteredProperties(
  filters: PropertyFilters,
  sort: SortOption = "alpha"
): Promise<Property[]> {
  let result = properties.filter((p) => p.status !== "vendida");

  if (filters.type) {
    result = result.filter((p) => p.type === filters.type);
  }
  if (filters.operation) {
    result = result.filter((p) => p.operation === filters.operation);
  }
  if (filters.neighborhood) {
    result = result.filter(
      (p) => p.location.neighborhood === filters.neighborhood
    );
  }
  // El slider de precio está en USD: no filtra propiedades en Gs, cuyos
  // montos (en guaraníes) no son comparables contra ese rango.
  if (filters.minPrice !== undefined) {
    result = result.filter(
      (p) =>
        p.price === null ||
        p.currency !== "USD" ||
        p.price >= filters.minPrice!
    );
  }
  if (filters.maxPrice !== undefined) {
    result = result.filter(
      (p) =>
        p.price === null ||
        p.currency !== "USD" ||
        p.price <= filters.maxPrice!
    );
  }
  if (filters.minBedrooms !== undefined) {
    result = result.filter((p) => p.specs.bedrooms >= filters.minBedrooms!);
  }

  if (sort === "price-asc") {
    result.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  } else if (sort === "price-desc") {
    result.sort((a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity));
  } else if (sort === "alpha") {
    result.sort((a, b) => a.title.localeCompare(b.title, "es"));
  }
  // "recent" mantiene el orden del JSON (el más nuevo primero por convención)

  return result;
}

export interface CityNeighborhoods {
  city: string;
  neighborhoods: string[];
}

/** Barrios agrupados por ciudad, con Asunción primero y el resto alfabético. */
export async function getNeighborhoodsByCity(): Promise<CityNeighborhoods[]> {
  const active = properties.filter((p) => p.status !== "vendida");
  const byCity = new Map<string, Set<string>>();

  for (const p of active) {
    const { city, neighborhood } = p.location;
    if (!byCity.has(city)) byCity.set(city, new Set());
    byCity.get(city)!.add(neighborhood);
  }

  const cities = Array.from(byCity.keys()).sort((a, b) => {
    if (a === "Asunción") return -1;
    if (b === "Asunción") return 1;
    return a.localeCompare(b, "es");
  });

  return cities.map((city) => ({
    city,
    neighborhoods: Array.from(byCity.get(city)!).sort((a, b) =>
      a.localeCompare(b, "es")
    ),
  }));
}

export interface Zone {
  name: string;
  slug: string;
  city: string;
}

/** Zonas (barrios) con propiedades activas, para las landing pages /propiedades/zona/[zona]. */
export async function getZones(): Promise<Zone[]> {
  const active = properties.filter((p) => p.status !== "vendida");
  const byNeighborhood = new Map<string, Zone>();

  for (const p of active) {
    const slug = slugify(p.location.neighborhood);
    if (!byNeighborhood.has(slug)) {
      byNeighborhood.set(slug, {
        name: p.location.neighborhood,
        slug,
        city: p.location.city,
      });
    }
  }

  return Array.from(byNeighborhood.values());
}

export async function getZoneBySlug(slug: string): Promise<Zone | undefined> {
  const zones = await getZones();
  return zones.find((z) => z.slug === slug);
}

export async function getPropertiesByZoneSlug(
  slug: string
): Promise<Property[]> {
  const active = properties.filter((p) => p.status !== "vendida");
  return active
    .filter((p) => slugify(p.location.neighborhood) === slug)
    .sort((a, b) => a.title.localeCompare(b.title, "es"));
}

export function formatPrice(
  price: number | null,
  currency: string
): string {
  if (price === null) return "Consultar precio";
  return `${currency} ${price.toLocaleString("es-AR")}`;
}
