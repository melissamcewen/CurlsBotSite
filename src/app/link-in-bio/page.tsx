import Link from 'next/link';
import Image from 'next/image';
import {
  ExternalLink,
  BookOpen,
  Mail,
  ChevronRight,
  ChevronDown,
} from 'lucide-react';
import { TikTokEmailSignup } from '@/components/EmailSignupVariants';

export default function TikTokPage() {
  return (
    <div className="min-h-screen bg-base-200">
      <div className="mx-auto max-w-[520px] px-4 py-8">
        {/* Header */}
        <header className="flex flex-col items-center text-center gap-3 mb-6">
          <div className="avatar">
            <div className="w-24 rounded-full ring-2 ring-base-300">
              <img src="/headshot.jpg" alt="Melissa McEwen" />
            </div>
          </div>
          <h1 className="text-2xl font-semibold text-base-content">
            @curlsbot
          </h1>
          <p className="text-base text-base-content/70">
            Your curly hair science guide
          </p>
        </header>

        {/* Lead Magnet / Email Signup */}
        <section className="card bg-base-100 border border-base-300 rounded-2xl shadow-lg mb-6">
          <div className="p-4 sm:p-5">
            <div className="flex items-center gap-2 mb-3">
              <Image
                src="/images/porosity/book.png"
                alt="Lightweight Products Guide"
                width={50}
                height={50}
                className="rounded"
              />
              <h2 className="text-lg font-semibold">
                Find light products for fine, wavy, or low-porosity hair
              </h2>
            </div>
            <p className="text-sm text-base-content/70 mb-3">
              Get the free ebook that shows how to spot lightweight formulas{' '}
              <span className="underline">anywhere.</span>
            </p>
            {/* Your existing component renders the input + button */}
            <TikTokEmailSignup />
          </div>
        </section>

        { /* blog /blog/rinse-off-conditioners-as-leave-ins */}
        <Link
          href="/blog/rinse-off-conditioners-as-leave-ins"
          className="group block rounded-2xl border border-base-300 bg-base-100 p-4 hover:bg-base-200/50 transition mb-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-base-200 grid place-items-center shrink-0">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-base font-medium">
                Rinse-Off Conditioners as Leave-In Conditioners
              </div>
              <div className="text-sm text-base-content/60 truncate">
                Can you use a rinse-off conditioner as a leave-in? Here&apos;s what the science says about using rinse-off conditioners as leave-ins.
              </div>
            </div>
          </div>
        </Link>

        {/* blog/guide-to-wavy-hair */}
        <Link
          href="/blog/guide-to-wavy-hair"
          className="group block rounded-2xl border border-base-300 bg-base-100 p-4 hover:bg-base-200/50 transition mb-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-base-200 grid place-items-center shrink-0">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-base font-medium">
                Guide to Wavy Hair: How to Care for Your Waves
              </div>
              <div className="text-sm text-base-content/60 truncate">
                A complete guide to wavy hair care and styling by @wavyhairroutines. Discover the best clarifying cleansers, lightweight conditioners, and drying hacks
              </div>
            </div>
          </div>
        </Link>

        {/* https://www.reddit.com/r/HaircareScience/wiki/index/common-myths/ */}
        <Link
          href="https://www.reddit.com/r/HaircareScience/wiki/index/common-myths/"
          className="group block rounded-2xl border border-base-300 bg-base-100 p-4 hover:bg-base-200/50 transition mb-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-base-200 grid place-items-center shrink-0">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-base font-medium">
                Common Haircare Myths
              </div>
              <div className="text-sm text-base-content/60 truncate">
                A list of common myths about hair care authored by myself and other haircarescience moderators
              </div>
            </div>
          </div>
        </Link>

        {/* Protein overload post /blog/mystery-of-protein-overload-a-scientific-investigation*/}
        <Link
          href="/blog/mystery-of-protein-overload-a-scientific-investigation"
          className="group block rounded-2xl border border-base-300 bg-base-100 p-4 hover:bg-base-200/50 transition mb-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-base-200 grid place-items-center shrink-0">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-base font-medium">
                Protein Overload: What&apos;s Actually Happening
              </div>
              <div className="text-sm text-base-content/60 truncate">
                Protein overload: myth, mystery, or science? We unravel the truth about protein, moisture, and why your hair feels the way it does.
              </div>
            </div>
          </div>
        </Link>

        {/* protein checker /labs/protein*/}
        <Link
          href="/labs/protein"
          className="group block rounded-2xl border border-base-300 bg-base-100 p-4 hover:bg-base-200/50 transition mb-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-base-200 grid place-items-center shrink-0">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-base font-medium">
                Protein Checker
              </div>
              <div className="text-sm text-base-content/60 truncate">
                See which protein and amino acid ingredients appear in a hair product list.
              </div>
            </div>
          </div>
        </Link>

        {/* Moisture post /blog/moisturization-myth*/}
        <Link
          href="/blog/moisturization-myth"
          className="group block rounded-2xl border border-base-300 bg-base-100 p-4 hover:bg-base-200/50 transition mb-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-base-200 grid place-items-center shrink-0">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-base font-medium">
                Moisturization: The Haircare Industry’s Biggest Lie
              </div>
              <div className="text-sm text-base-content/60 truncate">
                Moisturizing and hydrating are marketing words, not scientific ones. Here&apos;s what hair products actually do and what dry hair really means.
              </div>
            </div>
          </div>
        </Link>
        {/* Hard water post /blog/curly-hair-hard-water*/}
        <Link
          href="/blog/curly-hair-hard-water"
          className="group block rounded-2xl border border-base-300 bg-base-100 p-4 hover:bg-base-200/50 transition mb-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-base-200 grid place-items-center shrink-0">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-base font-medium">
                Hard Water Hair Solutions, Ranked by Scientific Evidence
              </div>
              <div className="text-sm text-base-content/60 truncate">
                Most hard water advice on the internet is bad. Here&apos;s a
                science-based guide breaking down what actually works and what
                doesn&apos;t. Updated for 2026.
              </div>
            </div>
            <ChevronRight className="ml-auto w-4 h-4 text-base-content/50 group-hover:translate-x-0.5 transition" />
          </div>
        </Link>

        {/* Hair Type Quiz */}
        <Link
          href="/hair-types/quiz"
          target="_blank"
          className="group block rounded-2xl border border-base-300 bg-base-100 p-4 hover:bg-base-200/50 transition mb-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-base-200 grid place-items-center shrink-0">
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-base font-medium">Learn your hair type</div>
              <div className="text-sm text-base-content/60 truncate">
                Take our hair type quiz to find out in just 2 minutes! (Or read
                about the [CurlsBot Curl Typing
                System](/blog/curlsbot-curl-typing))
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-base-content/50 group-hover:translate-x-0.5 transition shrink-0" />
          </div>
        </Link>
        {/* Links */}
        <nav className="space-y-3">
          {/* Curls Monthly */}
          <Link
            href="https://curlsmonthly.com/?ref=curlsbot"
            target="_blank"
            className="group block rounded-2xl border border-base-300 bg-base-100 p-3.5 hover:bg-base-200/50 transition"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-base-200 grid place-items-center shrink-0">
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="text-base font-medium">
                  Get $5 off Curls Monthly
                </div>
                <div className="text-sm text-base-content/60 truncate">
                  Try sample sizes of the products I use!
                </div>
              </div>
              <ChevronRight className="ml-auto w-4 h-4 text-base-content/50 group-hover:translate-x-0.5 transition" />
            </div>
          </Link>
          {/* All Blog Posts */}
          <Link
            href="/blog"
            className="group block rounded-2xl border border-base-300 bg-base-100 p-3.5 hover:bg-base-200/50 transition"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-base-200 grid place-items-center shrink-0">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="text-base font-medium">All Blog Posts</div>
                <div className="text-sm text-base-content/60 truncate">
                  Read the Curls Bot blog!
                </div>
              </div>
              <ChevronRight className="ml-auto w-4 h-4 text-base-content/50 group-hover:translate-x-0.5 transition" />
            </div>
          </Link>
        </nav>

        {/* Disclaimer */}
        <p className="text-center text-xs text-base-content/50 mt-8">
          Links may earn commission
        </p>
      </div>
    </div>
  );
}
