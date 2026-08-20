'use client';

import { useMemo, useState } from 'react';
import { govResources } from '@/data/govResources';
import PageHeader from '@/components/gov-resources/PageHeader';
import ResourceCard from '@/components/gov-resources/ResourceCard';
import { Search, Filter } from 'lucide-react';

export default function JobsPage() {
  const [search, setSearch] = useState('');
  const [subFilter, setSubFilter] = useState<string>('all');

  const jobs = useMemo(() => govResources.filter(r => r.category === 'job'), []);

  const filtered = useMemo(() => {
    return jobs.filter(r => {
      const matchesSearch = search === '' ||
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.description.toLowerCase().includes(search.toLowerCase()) ||
        r.source.toLowerCase().includes(search.toLowerCase());
      const matchesSub = subFilter === 'all' || r.subcategory === subFilter;
      return matchesSearch && matchesSub;
    });
  }, [jobs, search, subFilter]);

  const subcategories = useMemo(() => {
    const subs = new Set(jobs.map(r => r.subcategory));
    return Array.from(subs);
  }, [jobs]);

  return (
    <div>
      <PageHeader
        title="Government Jobs"
        description="Explore government job openings across education, health, agriculture, and other sectors."
        count={jobs.length}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-6">
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search jobs..."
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
            <p className="text-lg font-medium">No jobs found</p>
            <p className="text-sm">Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map(job => (
              <ResourceCard key={job.id} resource={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
