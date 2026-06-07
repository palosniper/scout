'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase';
import { BuilderProfile, Compensation, LookingFor } from '@/lib/types';
import { User } from '@supabase/supabase-js';
import { Loader2, Save, CheckCircle2, ExternalLink, Shuffle } from 'lucide-react';
import Link from 'next/link';
import { Avatar } from '@/components/Avatar';
import {
  CHAR_COLOR_KEYS,
  CHAR_GRADIENTS,
  CHAR_FACE_COUNT,
  CHAR_EYE_COUNT,
  CHAR_MOUTH_COUNT,
  parseChar,
  buildChar,
  randomChar,
} from '@/lib/avatar';

const LOOKING_FOR_OPTIONS: LookingFor[] = [
  'Developer', 'Designer', 'Co-Founder', 'Investor', 'Marketer', 'Other',
];

const COMPENSATION_OPTIONS: Compensation[] = [
  'Paid', 'Unpaid', 'Equity', 'Paid + Equity', 'Co-Founder', 'Open To Discuss',
];

export default function ProfilePage() {
  const router = useRouter();
  const supabase = createClient();

  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Partial<BuilderProfile>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) {
        router.push('/auth');
        return;
      }
      setUser(data.user);
      fetchProfile(data.user.id);
    });
  }, []);

  async function fetchProfile(userId: string) {
    const { data } = await supabase
      .from('builder_profiles')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();

    if (data) {
      setProfile(data as BuilderProfile);
    }
    setLoading(false);
  }

  const update = (field: keyof BuilderProfile, value: string | number | null) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  const handleSave = async () => {
    if (!user) return;
    setError('');
    setSaving(true);

    const payload = {
      user_id: user.id,
      name: profile.name || '',
      age: profile.age || null,
      location: profile.location || null,
      linkedin: profile.linkedin || null,
      building: profile.building || null,
      looking_for: profile.looking_for || null,
      compensation: profile.compensation || null,
      about: profile.about || null,
      avatar_url: profile.avatar_url || null,
    };

    const { data: existing } = await supabase
      .from('builder_profiles')
      .select('id')
      .eq('user_id', user.id)
      .maybeSingle();

    let error;
    if (existing) {
      ({ error } = await supabase
        .from('builder_profiles')
        .update(payload)
        .eq('user_id', user.id));
    } else {
      ({ error } = await supabase
        .from('builder_profiles')
        .insert(payload));
    }

    if (error) {
      setError(error.message);
    } else {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
    setSaving(false);
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center">
        <Loader2 className="w-5 h-5 animate-spin text-violet-500" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight mb-1">My Profile</h1>
          <p className="text-sm text-gray-500">
            Tell builders who you are and what you're building.
          </p>
        </div>
        <Link href="/" className="btn-ghost text-xs">
          <ExternalLink className="w-3.5 h-3.5" />
          View feed
        </Link>
      </div>

      <div className="space-y-6">
        {/* Avatar */}
        <section className="bg-white border border-gray-100 rounded-2xl p-5">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
            Your Character
          </h2>

          <div className="flex items-center gap-4 mb-5">
            <Avatar name={profile.name || '?'} avatar={profile.avatar_url || null} size={72} />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Build your little guy</p>
              <p className="text-xs text-gray-500">Mix and match, or shuffle for a surprise.</p>
            </div>
            <button
              onClick={() => update('avatar_url', randomChar())}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-violet-600 bg-violet-50 hover:bg-violet-100 rounded-lg transition-colors"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Shuffle
            </button>
          </div>

          {(() => {
            const cur = parseChar(profile.avatar_url || null) ?? { face: 0, eyes: 0, mouth: 0, color: 'violet' };
            const set = (patch: Partial<typeof cur>) =>
              update('avatar_url', buildChar(
                patch.face ?? cur.face,
                patch.eyes ?? cur.eyes,
                patch.mouth ?? cur.mouth,
                patch.color ?? cur.color,
              ));

            const Row = ({ label, count, key_, valueKey }: { label: string; count: number; key_: 'face' | 'eyes' | 'mouth'; valueKey: number }) => (
              <div className="mb-4">
                <label className="block text-xs font-medium text-gray-700 mb-2">{label}</label>
                <div className="flex flex-wrap gap-2">
                  {Array.from({ length: count }).map((_, i) => {
                    const preview = buildChar(
                      key_ === 'face' ? i : cur.face,
                      key_ === 'eyes' ? i : cur.eyes,
                      key_ === 'mouth' ? i : cur.mouth,
                      cur.color,
                    );
                    const active = valueKey === i;
                    return (
                      <button
                        key={i}
                        onClick={() => set({ [key_]: i } as Partial<typeof cur>)}
                        className={`rounded-lg border p-0.5 transition-colors ${
                          active ? 'border-violet-500 bg-violet-50' : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <Avatar name="" avatar={preview} size={36} />
                      </button>
                    );
                  })}
                </div>
              </div>
            );

            return (
              <>
                <Row label="Body" count={CHAR_FACE_COUNT} key_="face" valueKey={cur.face} />
                <Row label="Eyes" count={CHAR_EYE_COUNT} key_="eyes" valueKey={cur.eyes} />
                <Row label="Mouth" count={CHAR_MOUTH_COUNT} key_="mouth" valueKey={cur.mouth} />

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">Color</label>
                  <div className="flex flex-wrap gap-2">
                    {CHAR_COLOR_KEYS.map((key) => {
                      const [from, to] = CHAR_GRADIENTS[key];
                      const active = cur.color === key;
                      return (
                        <button
                          key={key}
                          onClick={() => set({ color: key })}
                          title={key}
                          style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
                          className={`w-8 h-8 rounded-lg transition-transform ${
                            active ? 'ring-2 ring-offset-2 ring-violet-500 scale-105' : 'hover:scale-105'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </>
            );
          })()}
        </section>

        {/* Basic Info */}
        <section className="bg-white border border-gray-100 rounded-2xl p-5">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
            Basic Info
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Full Name <span className="text-violet-500">*</span>
              </label>
              <input
                type="text"
                value={profile.name || ''}
                onChange={(e) => update('name', e.target.value)}
                placeholder="Jeremiah Pruitt"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Age</label>
              <input
                type="number"
                value={profile.age || ''}
                onChange={(e) => update('age', parseInt(e.target.value) || null)}
                placeholder="28"
                min={16}
                max={100}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Location</label>
              <input
                type="text"
                value={profile.location || ''}
                onChange={(e) => update('location', e.target.value)}
                placeholder="Colorado Springs, CO"
                className="input-field"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-700 mb-1">LinkedIn URL</label>
              <input
                type="url"
                value={profile.linkedin || ''}
                onChange={(e) => update('linkedin', e.target.value)}
                placeholder="https://linkedin.com/in/yourname"
                className="input-field"
              />
            </div>
          </div>
        </section>

        {/* What I'm Building */}
        <section className="bg-white border border-gray-100 rounded-2xl p-5">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
            What I'm Building
          </h2>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Project / Startup Name
            </label>
            <input
              type="text"
              value={profile.building || ''}
              onChange={(e) => update('building', e.target.value)}
              placeholder="PrePay"
              className="input-field"
            />
          </div>
          <div className="mt-4">
            <label className="block text-xs font-medium text-gray-700 mb-1">About Me</label>
            <textarea
              value={profile.about || ''}
              onChange={(e) => update('about', e.target.value)}
              placeholder="Tell other builders a bit about you and what you're working on..."
              rows={4}
              className="input-field resize-none"
            />
          </div>
        </section>

        {/* What I'm Looking For */}
        <section className="bg-white border border-gray-100 rounded-2xl p-5">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
            What I'm Looking For
          </h2>

          <div className="mb-4">
            <label className="block text-xs font-medium text-gray-700 mb-2">Role</label>
            <div className="flex flex-wrap gap-2">
              {LOOKING_FOR_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  onClick={() => update('looking_for', opt)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors duration-150 ${
                    profile.looking_for === opt
                      ? 'bg-violet-600 text-white border-violet-600'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-violet-300 hover:text-violet-600'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">Compensation</label>
            <div className="flex flex-wrap gap-2">
              {COMPENSATION_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  onClick={() => update('compensation', opt)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors duration-150 ${
                    profile.compensation === opt
                      ? 'bg-violet-600 text-white border-violet-600'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-violet-300 hover:text-violet-600'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Error */}
        {error && (
          <p className="text-xs text-red-600 bg-red-50 px-4 py-2.5 rounded-xl">{error}</p>
        )}

        {/* Save button */}
        <button
          onClick={handleSave}
          disabled={saving || !profile.name}
          className="w-full btn-primary justify-center py-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : saved ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              Saved!
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              Save Profile
            </>
          )}
        </button>
      </div>
    </div>
  );
}
