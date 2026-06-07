'use client';

import Link from 'next/link';
import { useState } from 'react';
import { BuilderProfile, Compensation } from '@/lib/types';
import { MapPin, Briefcase, Users, DollarSign, Share2, Check } from 'lucide-react';
import { Avatar } from './Avatar';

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

export function BuilderCard({ profile }: { profile: BuilderProfile }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const url = `${window.location.origin}/builders/${profile.id}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${profile.name} on Scout`, text: `Check out ${profile.name} building ${profile.building} on Scout`, url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {}
  };

  return (
    <Link href={`/builders/${profile.id}`} className="card group animate-fade-in block cursor-pointer">
      {/* Identity */}
      <div className="flex items-center gap-3 mb-3">
        <Avatar name={profile.name} avatar={profile.avatar_url} size={44} />

        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2">
            <h3 className="text-sm font-semibold text-gray-900 truncate">{profile.name}</h3>
            {profile.age && <span className="text-xs text-gray-400 flex-shrink-0">{profile.age}</span>}
          </div>
          {profile.location && (
            <div className="flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3 text-gray-400 flex-shrink-0" />
              <span className="text-xs text-gray-500 truncate">{profile.location}</span>
            </div>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 mb-4">
        <button
          onClick={handleShare}
          title="Share profile"
          className={`flex items-center justify-center gap-1.5 flex-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors duration-150 ${
            copied
              ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
              : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50 hover:text-gray-700'
          }`}
        >
          {copied ? <Check className="w-3 h-3" /> : <Share2 className="w-3 h-3" />}
          {copied ? 'Copied!' : 'Share'}
        </button>

        {profile.linkedin && (
          <a
            href={profile.linkedin.startsWith('http') ? profile.linkedin : `https://${profile.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-center gap-1.5 flex-1 px-2.5 py-1.5 bg-[#0A66C2] text-white text-xs font-medium rounded-lg hover:bg-[#0957A8] transition-colors duration-150"
          >
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            LinkedIn
          </a>
        )}
      </div>

      {/* Building */}
      {profile.building && (
        <div className="mb-3">
          <div className="flex items-center gap-1.5 mb-1">
            <Briefcase className="w-3 h-3 text-gray-400" />
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Building</span>
          </div>
          <p className="text-sm text-gray-900 font-medium pl-5">{profile.building}</p>
        </div>
      )}

      {/* About */}
      {profile.about && (
        <p className="text-xs text-gray-500 leading-relaxed mb-3 line-clamp-2">{profile.about}</p>
      )}

      {/* Tags */}
      <div className="flex items-center gap-2 flex-wrap">
        {profile.looking_for && (
          <div className="flex items-center gap-1.5">
            <Users className="w-3 h-3 text-gray-400" />
            <span className={`badge ${lookingForColors[profile.looking_for] ?? 'bg-gray-100 text-gray-600'}`}>
              {profile.looking_for}
            </span>
          </div>
        )}
        {profile.compensation && (
          <div className="flex items-center gap-1.5">
            <DollarSign className="w-3 h-3 text-gray-400" />
            <span className={`badge ${compensationColors[profile.compensation] ?? 'bg-gray-100 text-gray-600'}`}>
              {profile.compensation}
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}
