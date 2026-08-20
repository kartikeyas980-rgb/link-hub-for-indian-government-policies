'use client';

import { useMemo, useState } from 'react';
import { govResources } from '@/data/govResources';
import PageHeader from '@/components/gov-resources/PageHeader';
import ResourceCard from '@/components/gov-resources/ResourceCard';
import { Search, Filter } from 'lucide-react';

export default function SchemesPage() {
  const [search, setSearch] = useState('');
  const [subFilter, setSubFilter] = useState<string>('all');

  const schemes = useMemo(() => govResources.filter(r => r.category === 'scheme'), []);

  const filtered = useMemo(() => {
    return schemes.filter(r => {
      const matchesSearch = search === '' ||
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.description.toLowerCase().includes(search.toLowerCase()) ||
        r.source.toLowerCase().includes(search.toLowerCase());
      const matchesSub = subFilter === 'all' || r.subcategory === subFilter;
      return matchesSearch && matchesSub;
    });
  }, [schemes, search, subFilter]);

  const subcategories = useMemo(() => {
    const subs = new Set(schemes.map(r => r.subcategory));
    return Array.from(subs);
  }, [schemes]);

  return (
    <div>
      <PageHeader
        title="Government Schemes"
        description="Discover welfare schemes, subsidies, and programs from Indian government ministries."
        count={schemes.length}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-6">
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search schemes..."
              className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-gray-400" />
            <select
              value={subFilter}
              onChange={e => setSubFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
            >
              <option value="all">All Categories</option>
              {subcategories.map(sub => (
                <option key={sub} value={sub} className="capitalize">{sub}</option>
              ))}
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p className="text-lg font-medium">No schemes found</p>
            <p className="text-sm">Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map(scheme => (
              <ResourceCard key={scheme.id} resource={scheme} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
