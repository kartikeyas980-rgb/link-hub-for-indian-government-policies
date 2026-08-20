export interface PythonModelMetrics {
  name: string;
  category_accuracy: number;
  subcategory_accuracy: number;
  cv_category_mean: number;
  cv_category_std: number;
  cv_subcategory_mean: number;
  cv_subcategory_std: number;
}

export interface PythonClassifierResult {
  models: PythonModelMetrics[];
  best_category: string;
  best_subcategory: string;
  real_world_cv_category: number;
  real_world_cv_subcategory: number;
  training_examples: number;
  testing_examples: number;
  total_csv_entries: number;
  india_entries: number;
  labeled_entries: number;
  distribution: Record<string, number>;
  chartBase64: string | null;
  error?: string;
  details?: string;
}

export interface PythonStats {
  total: number;
  byCategory: Record<string, number>;
  bySubcategory: Record<string, number>;
}

export async function fetchPythonClassifierResult(): Promise<PythonClassifierResult> {
  try {
    const res = await fetch('/api/python/run');
    if (!res.ok) {
      const errData = await res.json();
      throw new Error(errData.details || errData.error || `HTTP ${res.status}`);
    }
    return await res.json();
  } catch (err) {
    return {
      models: [],
      best_category: '',
      best_subcategory: '',
      real_world_cv_category: 0,
      real_world_cv_subcategory: 0,
      training_examples: 0,
      testing_examples: 0,
      total_csv_entries: 0,
      india_entries: 0,
      labeled_entries: 0,
      distribution: {},
      chartBase64: null,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

export async function classifyWithPython(text: string): Promise<{
  category: string;
  subcategory: string;
  error?: string;
}> {
  try {
    const res = await fetch('/api/python/classify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    if (!res.ok) {
      const errData = await res.json();
      throw new Error(errData.details || errData.error || `HTTP ${res.status}`);
    }
    return await res.json();
  } catch (err) {
    return {
      category: '',
      subcategory: '',
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

export async function fetchPythonResources(params?: {
  category?: string;
  subcategory?: string;
  search?: string;
  page?: number;
  limit?: number;
}): Promise<{
  resources: Record<string, string | number>[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
  stats: PythonStats;
}> {
  const searchParams = new URLSearchParams();
  if (params?.category) searchParams.set('category', params.category);
  if (params?.subcategory) searchParams.set('subcategory', params.subcategory);
  if (params?.search) searchParams.set('search', params.search);
  if (params?.page) searchParams.set('page', String(params.page));
  if (params?.limit) searchParams.set('limit', String(params.limit));

  const query = searchParams.toString();
  const url = `/api/python/resources${query ? '?' + query : ''}`;

  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return await res.json();
  } catch {
    return { resources: [], pagination: { page: 1, limit: 0, total: 0, totalPages: 0 }, stats: { total: 0, byCategory: {}, bySubcategory: {} } };
  }
}
