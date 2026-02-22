export const API_BASE_URL = process.env.NEXT_PUBLIC_URL || '';

export const categoryEndpoints = {
  getBySlug: (slug: string) => `${API_BASE_URL}/category/slug/${slug}`,
  getHierarchy: () => `${API_BASE_URL}/category/hierarchy`,
  getParents: () => `${API_BASE_URL}/category/parents`,
  getChildren: (parentId: string) => `${API_BASE_URL}/category/parent/${parentId}/children`,
};

export const homeSectionsEndpoints = {
  getAll: (locale?: string) => `${API_BASE_URL}/home-sections${locale ? `?locale=${locale}` : ''}`,
  getById: (id: string, locale?: string) => `${API_BASE_URL}/home-sections/${id}${locale ? `?locale=${locale}` : ''}`,
};
