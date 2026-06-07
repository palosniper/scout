'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase';
import { BuilderCard } from '@/components/BuilderCard';
import { BuilderProfile } from '@/lib/types';
import { Search, SlidersHorizontal } from 'lucide-react';

const FILTER_OPTIONS = ['Developer', 'Designer', 'Co-Founder', 'Investor', 'Marketer'];

export default function DiscoverPage() {
  const [profiles, setProfiles] = useState<BuilderProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const supabase = createClient();

  useEffect(() => {
    fetchProfiles();
  }, []);

  async function fetchProfiles() {
    setLoading(true);
    const { data, error } = await supabase
      .from('builder_profiles')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setProfiles(data as BuilderProfile[]);
    }
    setLoading(false);
  }

  const filtered = profiles.filter((p) => {
    const matchesFilter = !activeFilter || p.looking_for === activeFilter;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      p.name?.toLowerCase().includes(q) ||
      p.building?.toLowerCase().includes(q) ||
      p.location?.toLowerCase().includes(q) ||
      p.about?.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Hero */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">
          Meet people building things.
        </h1>
        <p className="text-gray-500 text-base">
          A free network for builders. Share what you're making. Find who you need.
        </p>
      </div>

      {/* Search + Filters */}
      <div className="mb-8 space-y-5">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search builders, projects, locations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-10"
          />
        </div>

        {/* Filter chips */}
        <div>
          <span className="flex items-center gap-1.5 text-xs font-medium text-gray-400 mb-2">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Looking for
          </span>
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setActiveFilter(null)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-full border transition-colors duration-150 ${
                !activeFilter
                  ? 'bg-violet-600 text-white border-violet-600'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-violet-300 hover:text-violet-600'
              }`}
            >
              All
            </button>
            {FILTER_OPTIONS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(activeFilter === f ? null : f)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-full border transition-colors duration-150 ${
                  activeFilter === f
                    ? 'bg-violet-600 text-white border-violet-600'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-violet-300 hover:text-violet-600'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="h-52 rounded-2xl bg-gray-50 animate-pulse border border-gray-100"
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-24">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-100 to-blue-100 flex items-center justify-center mx-auto mb-4">
            <Search className="w-5 h-5 text-violet-500" />
          </div>
          <p className="text-gray-900 font-medium mb-1">No builders found</p>
          <p className="text-sm text-gray-500">
            {profiles.length === 0
              ? 'Be the first to create a profile!'
              : 'Try adjusting your search or filters.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((profile) => (
            <BuilderCard key={profile.id} profile={profile} />
          ))}
        </div>
      )}

      {/* Count */}
      {!loading && filtered.length > 0 && (
        <p className="text-xs text-gray-400 text-center mt-8">
          {filtered.length} builder{filtered.length !== 1 ? 's' : ''}
          {activeFilter ? ` looking for ${activeFilter}` : ''}
        </p>
      )}
    </div>
  );
}
