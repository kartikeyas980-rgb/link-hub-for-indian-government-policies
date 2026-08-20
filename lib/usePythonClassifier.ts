'use client';

import { useState, useEffect } from 'react';
import { govResources, type GovResource } from '@/data/govResources';
import { fetchPythonResources } from '@/lib/pythonClassifier';

export function usePythonClassifier(subcategory: string) {
  const [usePythonML, setUsePythonML] = useState(false);
  const [pythonResources, setPythonResources] = useState<GovResource[]>([]);

  useEffect(() => {
    if (!usePythonML) return;
    fetchPythonResources({ subcategory, limit: 500 }).then(data => {
      const mapped: GovResource[] = data.resources.map(
        (r: Record<string, string | number>, i: number) => ({
          id: Number(r.id) || 1000 + i,
          name: String(r.title),
          description: String(r.description),
          source: String(r.primary_category || 'Government of India'),
          url: String(r.url),
          eligibility: '',
          salaryOrGrants: '',
          deadline: '',
          category: r.predicted_category as 'scheme' | 'job',
          subcategory: r.predicted_subcategory as
            | 'education'
            | 'health'
            | 'agriculture'
            | 'others',
        }),
      );
      setPythonResources(mapped);
    });
  }, [usePythonML, subcategory]);

  const resources: GovResource[] = usePythonML
    ? pythonResources
    : govResources.filter(r => r.subcategory === subcategory);

  return { resources, usePythonML, setUsePythonML };
}
