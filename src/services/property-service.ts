import type { FilterState, Property, PropertyCategory } from '@/core/types';
import { defaultFilters } from '@/core/types';
import { mockData } from '@/data/mock';

export function filterProperties(
  properties: Property[],
  filters: FilterState,
  category?: PropertyCategory,
): Property[] {
  let result = [...properties];

  if (category) {
    result = result.filter((p) => p.category === category);
  } else if (filters.category) {
    result = result.filter((p) => p.category === filters.category);
  }

  if (filters.query.trim()) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q),
    );
  }

  if (filters.city) {
    result = result.filter((p) => p.city.toLowerCase() === filters.city.toLowerCase());
  }

  if (filters.types.length > 0) {
    result = result.filter((p) => filters.types.includes(p.type));
  }

  result = result.filter((p) => p.price >= filters.priceMin && p.price <= filters.priceMax);

  if (filters.bedrooms !== null) {
    result = result.filter((p) => p.bedrooms >= filters.bedrooms!);
  }
  if (filters.bathrooms !== null) {
    result = result.filter((p) => p.bathrooms >= filters.bathrooms!);
  }

  result = result.filter((p) => p.area >= filters.areaMin && p.area <= filters.areaMax);

  if (filters.furnished !== null) result = result.filter((p) => p.furnished === filters.furnished);
  if (filters.petFriendly !== null) result = result.filter((p) => p.petFriendly === filters.petFriendly);
  if (filters.parking !== null) result = result.filter((p) => p.parking === filters.parking);
  if (filters.swimmingPool !== null) result = result.filter((p) => p.swimmingPool === filters.swimmingPool);
  if (filters.gym !== null) result = result.filter((p) => p.gym === filters.gym);
  if (filters.security !== null) result = result.filter((p) => p.security === filters.security);

  if (filters.amenities.length > 0) {
    result = result.filter((p) =>
      filters.amenities.every((a) => p.amenities.some((pa) => pa.toLowerCase().includes(a.toLowerCase()))),
    );
  }

  switch (filters.sortBy) {
    case 'oldest':
      result.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      break;
    case 'price_high':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'price_low':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'newest':
    default:
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  return result;
}

export const propertyService = {
  getAll: () => mockData.properties,
  getById: (id: string) => mockData.properties.find((p) => p.id === id),
  getFeatured: (category?: PropertyCategory) =>
    filterProperties(
      mockData.properties.filter((p) => p.featured),
      { ...defaultFilters, sortBy: 'newest' },
      category,
    ).slice(0, 10),
  getPopular: (category?: PropertyCategory) => {
    const sorted = [...mockData.properties].sort((a, b) => b.views - a.views);
    return category ? sorted.filter((p) => p.category === category).slice(0, 10) : sorted.slice(0, 10);
  },
  getRecent: (category?: PropertyCategory) => {
    const sorted = [...mockData.properties].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
    return category ? sorted.filter((p) => p.category === category).slice(0, 10) : sorted.slice(0, 10);
  },
  getLuxury: (category?: PropertyCategory) => {
    const luxury = mockData.properties.filter((p) => p.price > 50_000_000 || p.type === 'penthouse');
    return category ? luxury.filter((p) => p.category === category).slice(0, 8) : luxury.slice(0, 8);
  },
  getSimilar: (property: Property) =>
    mockData.properties
      .filter((p) => p.id !== property.id && p.city === property.city && p.type === property.type)
      .slice(0, 6),
  search: (filters: FilterState, category?: PropertyCategory) =>
    filterProperties(mockData.properties, filters, category),
  getAgent: (agentId: string) => mockData.agents.find((a) => a.id === agentId),
};
