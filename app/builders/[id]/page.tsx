'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase';
import { BuilderProfile, Compensation } from '@/lib/types';
import { MapPin, ArrowLeft, Briefcase, Users, DollarSign, Loader2, Share2, Check } from 'lucide-react';
import { Avatar } from '@/components/Avatar';

const compensationColors: Record<Compensation, string> = {
  'Paid': 'bg-emerald-50 text-emerald-700',
  'Unpaid': 'bg-gray-100 text-gray-600',
  'Equity': 'bg-violet-50 text-violet-700',
  'Paid + Equity': 'bg-blue-50 text-blue-700',
  'Co-Founder': 'bg-amber-50 text-amber-700',
  'Open To Discuss': 'bg-purple-50 text-purple-700',
};

const lookingForColors: Record<string, string> = {
  'Developer': 'bg-blue-50 text-blue-700',
  'Designer': 'bg-pink-50 text-pink-700',
  'Co-Founder': 'bg-amber-50 text-amber-700',
  'Investor': 'bg-emerald-50 text-emerald-700',
  'Marketer': 'bg-orange-50 text-orange-700',
  'Other': 'bg-gray-100 text-gray-600',
};

export default function BuilderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const supabase = createClient();
  const [profile, setProfile] = useState<BuilderProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${profile?.name} on Scout`, text: `Check out ${profile?.name} building ${profile?.building} on Scout`, url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {}
  };

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from('builder_profiles')
        .select('*')
        .eq('id', id)
        .single();

      if (error || !data) {
        router.push('/');
        return;
      }
      setProfile(data as BuilderProfile);
      setLoading(false);
    }
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center">
        <Loader2 className="w-5 h-5 animate-spin text-violet-500" />
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 animate-fade-in">
      {/* Back + Share */}
      <div className="flex items-center justify-between mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Discover
        </Link>

        <button
          onClick={handleShare}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg border transition-colors duration-150 ${
            copied
              ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
              : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:text-gray-900'
          }`}
        >
          {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
          {copied ? 'Copied!' : 'Share'}
        </button>
      </div>

      {/* Profile header */}
      <div className="flex items-start gap-5 mb-8">
        <Avatar name={profile.name} avatar={profile.avatar_url} size={64} />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{profile.name}</h1>
            {profile.age && (
              <span className="text-sm text-gray-400">{profile.age}</span>
            )}
          </div>
          {profile.location && (
            <div className="flex items-center gap-1.5 mt-1">
              <MapPin className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-sm text-gray-500">{profile.location}</span>
            </div>
          )}

          {/* LinkedIn */}
          {profile.linkedin && (
            <a
              href={profile.linkedin.startsWith('http') ? profile.linkedin : `https://${profile.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-3 px-3 py-1.5 bg-[#0A66C2] text-white text-xs font-medium rounded-lg hover:bg-[#0957A8] transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              Connect on LinkedIn
            </a>
          )}
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-4">
        {/* Building */}
        {profile.building && (
          <div className="bg-white border border-gray-100 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-2">
              <Briefcase className="w-4 h-4 text-violet-500" />
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Building</span>
            </div>
            <p className="text-lg font-semibold text-gray-900">{profile.building}</p>
          </div>
        )}

        {/* About */}
        {profile.about && (
          <div className="bg-white border border-gray-100 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">About</span>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">{profile.about}</p>
          </div>
        )}

        {/* Looking For + Compensation */}
        {(profile.looking_for || profile.compensation) && (
          <div className="bg-white border border-gray-100 rounded-2xl p-5">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-4">
              Looking For
            </span>
            <div className="flex flex-wrap gap-3">
              {profile.looking_for && (
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span className={`badge text-sm px-3 py-1 ${lookingForColors[profile.looking_for] ?? 'bg-gray-100 text-gray-600'}`}>
                    {profile.looking_for}
                  </span>
                </div>
              )}
              {profile.compensation && (
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-gray-400" />
                  <span className={`badge text-sm px-3 py-1 ${compensationColors[profile.compensation] ?? 'bg-gray-100 text-gray-600'}`}>
                    {profile.compensation}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Joined */}
      <p className="text-xs text-gray-400 text-center mt-8">
        Joined {new Date(profile.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
      </p>
    </div>
  );
}
