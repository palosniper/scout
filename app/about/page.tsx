import Link from 'next/link';
import { Avatar } from '@/components/Avatar';

export const metadata = {
  title: 'About — Scout',
  description: 'Scout is a free network for people building things.',
};

export default function AboutPage() {
  return (
    <div className="max-w-xl mx-auto px-4 py-16 animate-fade-in">
      {/* Mascot */}
      <div className="flex justify-center mb-8">
        <Avatar name="Scout" avatar="char:2:4:1:violet" size={88} />
      </div>

      {/* Headline */}
      <h1 className="text-3xl font-bold text-gray-900 tracking-tight text-center mb-4">
        Meet people building things.
      </h1>

      <p className="text-gray-500 text-center leading-relaxed mb-10">
        Scout is a free network for builders. Not a résumé site. Not another inbox.
        Just a simple place to share what you're working on right now and find the
        people you need to build it.
      </p>

      {/* Three lines */}
      <div className="space-y-4 mb-12">
        <div className="flex gap-3">
          <span className="text-violet-600 font-semibold text-sm flex-shrink-0">01</span>
          <p className="text-sm text-gray-700">
            <span className="font-medium text-gray-900">Share what you're building.</span> Your project, what you need, and how to reach you.
          </p>
        </div>
        <div className="flex gap-3">
          <span className="text-violet-600 font-semibold text-sm flex-shrink-0">02</span>
          <p className="text-sm text-gray-700">
            <span className="font-medium text-gray-900">Discover other builders.</span> Search and filter by who they're looking for.
          </p>
        </div>
        <div className="flex gap-3">
          <span className="text-violet-600 font-semibold text-sm flex-shrink-0">03</span>
          <p className="text-sm text-gray-700">
            <span className="font-medium text-gray-900">Connect directly.</span> One tap to their LinkedIn. No middleman.
          </p>
        </div>
      </div>

      {/* LinkedIn vs Scout */}
      <div className="grid grid-cols-2 gap-3 mb-12">
        <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
          <p className="text-xs font-medium text-gray-400 mb-1">LinkedIn</p>
          <p className="text-sm text-gray-700">What have you done?</p>
        </div>
        <div className="bg-violet-50 border border-violet-100 rounded-xl p-4">
          <p className="text-xs font-medium text-violet-400 mb-1">Scout</p>
          <p className="text-sm text-gray-900 font-medium">What are you building right now?</p>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center">
        <Link href="/profile" className="btn-primary justify-center inline-flex">
          Create your profile
        </Link>
        <p className="text-xs text-gray-400 mt-4">Free. Always.</p>
      </div>
    </div>
  );
}
