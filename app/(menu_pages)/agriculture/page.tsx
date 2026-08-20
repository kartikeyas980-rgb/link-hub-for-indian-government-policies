'use client';

import { useMemo, useState } from 'react';
import { usePythonClassifier } from '@/lib/usePythonClassifier';
import PageHeader from '@/components/gov-resources/PageHeader';
import ResourceCard from '@/components/gov-resources/ResourceCard';
import { Search, FlaskConical } from 'lucide-react';

export default function AgriculturePage() {
  const [search, setSearch] = useState('');
  const { resources, usePythonML, setUsePythonML } = usePythonClassifier('agriculture');

  const filtered = useMemo(() => {
    if (search === '') return resources;
    return resources.filter(r =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.description.toLowerCase().includes(search.toLowerCase()) ||
      r.source.toLowerCase().includes(search.toLowerCase())
    );
  }, [resources, search]);

  return (
    <div>
      <PageHeader
        title="Agriculture Resources"
        description="Farming schemes, agricultural programs, and agri-sector job openings classified by Python ML."
        count={resources.length}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-6">
        <div className="flex flex-col sm:flex-row gap-3 mb-6 items-start sm:items-center">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search agriculture resources..."
              className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={() => setUsePythonML(!usePythonML)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all border ${
              usePythonML
                ? 'bg-green-100 text-green-700 border-green-300'
                : 'bg-white text-gray-600 border-gray-300 hover:border-green-300'
            }`}
          >
            <FlaskConical size={15} />
            {usePythonML ? 'Python Model ON' : 'Python Model OFF'}
          </button>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p className="text-lg font-medium">No agriculture resources found</p>
            <p className="text-sm">Try adjusting your search criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map(r => (
              <ResourceCard key={r.id} resource={r} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
