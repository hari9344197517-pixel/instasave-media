import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Film,
  Image as ImageIcon,
  Clock,
  Bookmark,
  UserCheck,
  Scale,
  Wrench,
  HelpCircle,
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageRoute } from '../types';

const GUIDE_NAV_ITEMS: { id: Exclude<PageRoute, 'not-found'>; href: string; label: string }[] = [
  { id: 'reels-guide', href: '/instagram-reels-guide', label: 'Reels Guide' },
  { id: 'photo-post-guide', href: '/instagram-photo-post-guide', label: 'Photo & Post Guide' },
  { id: 'stories-guide', href: '/instagram-stories-guide', label: 'Stories Guide' },
  { id: 'highlights-guide', href: '/instagram-highlights-guide', label: 'Highlights Guide' },
  { id: 'profile-photo-guide', href: '/instagram-profile-photo-guide', label: 'Profile Photo Guide' },
  { id: 'copyright-guide', href: '/copyright-guide', label: 'Copyright & Ethics' },
  { id: 'troubleshooting', href: '/troubleshooting', label: 'Troubleshooting' },
  { id: 'faq', href: '/faq', label: 'FAQ' },
];

const DEDICATED_FAQS: { question: string; answer: string }[] = [
  {
    question: 'How does InstaSaveMedia work?',
    answer:
      'When you submit a public Instagram URL into InstaSaveMedia, our server validates the link format and checks it against security rules (including SSRF protections against private network addresses). It then reads publicly accessible metadata or relays a public media lookup so your browser can preview the media and save an authorized MP4, JPEG, or audio file via our streaming proxy without permanently storing the file on our servers.',
  },
  {
    question: 'Which content types are supported?',
    answer:
      'InstaSaveMedia includes active tabs for Video posts (/p/ and /tv/), Reels (/reel/ and /reels/), current active public Stories (/stories/), single Photos and multi-slide Carousel posts (/p/), and Audio extracted from public Reels or videos. InstaSaveMedia does not currently include a dedicated Highlights batch tab or a standalone Profile Photo (DP) downloader tab.',
  },
  {
    question: 'Why might a link not work?',
    answer:
      'A link can fail for several common reasons: the post belongs to a Private Instagram account, the Reel or Story was deleted or archived, a Story passed its 24-hour window, the URL contains a typo or points to an unsupported page (such as /explore/ or Direct Messages), or upstream Instagram/CDN rate limits temporarily blocked automated lookups.',
  },
  {
    question: 'Can private content be downloaded?',
    answer:
      'No. InstaSaveMedia strictly respects Instagram privacy settings and technical access controls. It never logs into Instagram accounts, never bypasses login walls, and cannot retrieve posts, Reels, or Stories from private profiles or Close Friends lists.',
  },
  {
    question: 'Does InstaSaveMedia require an Instagram password?',
    answer:
      'No. Never share your Instagram username, password, or session cookies with any third-party downloader. InstaSaveMedia operates without user registration or Instagram account login and only inspects publicly reachable URLs.',
  },
  {
    question: 'How is user privacy handled?',
    answer:
      'Submitted Instagram URLs are processed transiently in server memory only long enough to return preview links or stream your download, and full query strings are omitted from application logs. Optional recent download history and display preferences (light/dark theme, language, and cookie consent choices) stay locally in your browser storage and can be cleared whenever you choose.',
  },
  {
    question: 'Can users download content created by others?',
    answer:
      'Only if you hold explicit authorization, a valid license, or a recognized statutory exception under applicable copyright law. Publicly viewable media on Instagram is still protected by copyright belonging to the creator or rights holder—public visibility does not make third-party videos, photos, or audio free to copy or repost.',
  },
  {
    question: 'What permissions are required?',
    answer:
      'Before saving or reusing someone else’s Instagram post, Reel, Story, or audio track, you should obtain direct permission from the copyright owner (or confirm that the work is licensed under terms such as Creative Commons that explicitly permit downloading and your intended use). Credit alone does not replace copyright permission.',
  },
  {
    question: 'Why can a download fail?',
    answer:
      'Downloads can fail if the temporary CDN media signature expired before you clicked Save, if your browser blocks popups/downloads or runs low on storage, if corporate/school DNS filters block media CDN domains, or if too many requests were sent within a short window (HTTP 429 rate limiting). Re-submitting the link to refresh the stream URL usually resolves expired signatures.',
  },
  {
    question: 'How can users report copyright concerns?',
    answer:
      'Copyright owners and authorized agents can submit a removal request using the interactive form on our DMCA & Copyright Policy page (/dmca) or email dmca@instasavemedia.com directly with the specific URLs and required ownership statement so we can review and block access promptly.',
  },
];

export const GuidePages: React.FC = () => {
  const { currentPage, navigateTo, setActiveTab } = useApp();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const isGuidePage =
    currentPage === 'reels-guide' ||
    currentPage === 'photo-post-guide' ||
    currentPage === 'stories-guide' ||
    currentPage === 'highlights-guide' ||
    currentPage === 'profile-photo-guide' ||
    currentPage === 'copyright-guide' ||
    currentPage === 'troubleshooting' ||
    currentPage === 'faq';

  if (!isGuidePage) return null;

  const openTool = (tab: 'video' | 'reels' | 'story' | 'photo' | 'audio') => {
    setActiveTab(tab);
    navigateTo('home');
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-4 sm:py-8 animate-in fade-in duration-200">
      {/* Top Navigation Bar */}
      <div className="mb-6 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('home');
            }}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-pink-600 dark:hover:text-pink-400 transition-colors shadow-xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Downloader</span>
          </a>

          <a
            href="/copyright-guide"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('copyright-guide');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Responsible Use Policy</span>
          </a>
        </div>

        <nav
          aria-label="Instagram Guides and Help Navigation"
          className="flex flex-wrap items-center gap-1.5 text-xs font-medium bg-white/70 dark:bg-slate-900/70 p-2 rounded-2xl border border-slate-200/80 dark:border-slate-800"
        >
          {GUIDE_NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                navigateTo(item.id);
              }}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                currentPage === item.id
                  ? 'bg-pink-500/15 text-pink-600 dark:text-pink-400 font-bold'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <article className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300 space-y-6">
        {/* ============================================================== */}
        {/* 1. INSTAGRAM REELS SAVING GUIDE                                */}
        {/* ============================================================== */}
        {currentPage === 'reels-guide' && (
          <>
            <header className="border-b border-slate-100 dark:border-slate-800 pb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 text-pink-600 dark:text-pink-400 text-xs font-bold uppercase tracking-wider mb-3">
                <Film className="w-3.5 h-3.5" />
                <span>Media Backup Guide</span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Instagram Reels Saving Guide
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                A practical walkthrough for creators, social media managers, and authorized collaborators looking to save clean MP4 backups of publicly accessible Instagram Reels.
              </p>
            </header>

            <section className="space-y-4 text-sm leading-relaxed">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                When You Should Save an Instagram Reel
              </h2>
              <p>
                Creators frequently export edited Reels inside Instagram with effects, captions, or audio synced directly in the in-app editor, only to realize later that they do not have a clean local MP4 copy stored outside their phone&apos;s camera roll. InstaSaveMedia helps you archive your own public Reels—or Reels for which you hold written permission from the rights holder—directly in Safari, Chrome, Edge, or Firefox.
              </p>

              <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">
                Step-by-Step Instructions
              </h2>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Step 1: Verify Account Visibility and Link Format
              </h3>
              <p>
                Make sure the Reel is published on a <strong>Public</strong> Instagram account. Standard Reel links follow the pattern <span className="font-mono text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">https://www.instagram.com/reel/CODE/</span> or <span className="font-mono text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">https://www.instagram.com/reels/CODE/</span>. Tracking query parameters (such as <span className="font-mono text-xs">?igsh=...</span>) can remain or be trimmed—either form is accepted.
              </p>

              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Step 2: Paste into the Reels Downloader
              </h3>
              <p>
                Open our{' '}
                <a
                  href="/instagram-reels-downloader"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('reels-downloader');
                  }}
                  className="text-pink-600 dark:text-pink-400 underline font-semibold"
                >
                  Instagram Reels Downloader
                </a>{' '}
                or select the <strong>Reels</strong> tab on the homepage. Paste your copied URL and click <strong>Download</strong>. Our backend validates the URL structure before fetching the publicly available stream.
              </p>

              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Step 3: Preview and Save Video or Audio
              </h3>
              <p>
                Once loaded, inspect the inline player to verify it is the exact clip you expected. Click <strong>Download Video</strong> to save the MP4 file through our streaming attachment proxy, or choose <strong>Download Audio (MP3)</strong> strictly if you own or hold licensing rights to the accompanying audio track.
              </p>

              <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">
                Video Quality &amp; Technical Limitations
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Source-Dependent Quality:</strong> InstaSaveMedia delivers the MP4 resolution returned by Instagram&apos;s public CDN (commonly up to 1080p vertical MP4 depending on how the Reel was uploaded and compressed by Instagram). We do not upscale or artificially enhance lower-resolution uploads.</li>
                <li><strong>Audio Licensing Distinction:</strong> Even if you created the video footage in your Reel, trending background music may belong to record labels or third-party artists. Check music licensing before reusing extracted audio outside Instagram.</li>
                <li><strong>Private &amp; Restricted Clips:</strong> Private profiles, age-gated videos, region-locked music videos, and Drafts cannot be retrieved because InstaSaveMedia never bypasses login authentication.</li>
              </ul>

              <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">
                Quick Troubleshooting for Reels
              </h2>
              <p>
                If a valid public Reel returns an error, check whether the link was copied from a private profile, whether the creator recently deleted or restricted the Reel, or whether upstream CDN rate limits are active. See our{' '}
                <a
                  href="/troubleshooting"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('troubleshooting');
                  }}
                  className="text-pink-600 dark:text-pink-400 underline font-semibold"
                >
                  Troubleshooting Guide
                </a>{' '}
                for step-by-step fixes.
              </p>
            </section>
          </>
        )}

        {/* ============================================================== */}
        {/* 2. INSTAGRAM PHOTO AND POST GUIDE                              */}
        {/* ============================================================== */}
        {currentPage === 'photo-post-guide' && (
          <>
            <header className="border-b border-slate-100 dark:border-slate-800 pb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 text-xs font-bold uppercase tracking-wider mb-3">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Posts &amp; Carousels Guide</span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Instagram Photo and Post Guide
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                Understand how single-image posts and multi-slide Instagram carousels work in InstaSaveMedia, why direct JPEG files outperform screenshots, and what limitations apply.
              </p>
            </header>

            <section className="space-y-4 text-sm leading-relaxed">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Supported Feed Post Formats
              </h2>
              <p>
                Standard Instagram feed posts use URLs formatted as <span className="font-mono text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">https://www.instagram.com/p/SHORTCODE/</span>. A single <span className="font-mono text-xs">/p/</span> URL can contain:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><strong>Single Photo Post:</strong> One square, portrait (4:5), or landscape JPEG image.</li>
                <li><strong>Single Video Post:</strong> One feed video clip served as MP4.</li>
                <li><strong>Multi-Slide Carousel Post:</strong> Up to 10 or more slides mixing photos and videos inside one link.</li>
              </ul>

              <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">
                How to Preview and Save Authorized Posts
              </h2>
              <ol className="list-decimal pl-5 space-y-2">
                <li>Open the public Instagram post you created or are permitted to back up and select <strong>Copy Link</strong> from the share menu.</li>
                <li>Visit the{' '}
                  <a
                    href="/instagram-photo-downloader"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('photo-downloader');
                    }}
                    className="text-pink-600 dark:text-pink-400 underline font-semibold"
                  >
                    Instagram Photo &amp; Post Downloader
                  </a>{' '}
                  (or select the <strong>Photo</strong> tab for image carousels, or <strong>Video</strong> tab for feed videos).
                </li>
                <li>Paste the link and click <strong>Download</strong>.</li>
                <li>For carousels, use the left/right arrows or thumbnail strip below the preview image to pick each slide, verify it with the zoom modal if needed, and download each JPEG cleanly.</li>
              </ol>

              <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">
                Image Quality &amp; Practical Limitations
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Instagram Server Compression:</strong> When an image is uploaded to Instagram, Meta automatically optimizes and compresses it for web delivery (typically up to 1080px or 1440px wide JPEG). InstaSaveMedia saves that publicly delivered JPEG without extra browser screenshot cropping, though it cannot recover uncompressed RAW or PSD originals deleted from your device.</li>
                <li><strong>No Bulk Profile Scraping:</strong> InstaSaveMedia processes one specific post URL at a time rather than scraping entire accounts, keeping server load modest and protecting user privacy.</li>
                <li><strong>Responsible Photo Reuse:</strong> Photography, illustrations, infographics, and brand visuals remain protected by copyright. Always verify ownership or explicit creator permission before saving or republishing any post image.</li>
              </ul>
            </section>
          </>
        )}

        {/* ============================================================== */}
        {/* 3. INSTAGRAM STORIES GUIDE                                     */}
        {/* ============================================================== */}
        {currentPage === 'stories-guide' && (
          <>
            <header className="border-b border-slate-100 dark:border-slate-800 pb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
                <Clock className="w-3.5 h-3.5" />
                <span>24-Hour Ephemeral Media Guide</span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Instagram Stories Guide
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                How public Instagram Stories are handled on InstaSaveMedia, why strict 24-hour and privacy limits apply, and how creators should archive their own Story media.
              </p>
            </header>

            <section className="space-y-4 text-sm leading-relaxed">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                How Instagram Stories Differ from Feed Posts
              </h2>
              <p>
                Unlike permanent Reels or feed posts, Instagram Stories are ephemeral 9:16 vertical slides designed to expire automatically after 24 hours. Because Stories are tied closely to viewer privacy and account controls, Instagram imposes stricter access rules on Story endpoints than on regular feed posts.
              </p>

              <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">
                Preserving Your Authorized Public Story
              </h2>
              <ol className="list-decimal pl-5 space-y-2">
                <li>Select the <strong>Story</strong> tab inside the{' '}
                  <button
                    type="button"
                    onClick={() => openTool('story')}
                    className="text-pink-600 dark:text-pink-400 underline font-semibold cursor-pointer"
                  >
                    InstaSaveMedia Story Tool
                  </button>.
                </li>
                <li>Copy the active public Story link (for example, <span className="font-mono text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">https://www.instagram.com/stories/username/</span>) while the Story is still live within its 24-hour public window.</li>
                <li>Paste the link and click <strong>Download</strong>. If publicly reachable, InstaSaveMedia displays the <strong>Current Active Story</strong> preview as either a photo Story (JPEG) or video Story (MP4).</li>
              </ol>

              <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">
                Important Privacy &amp; Technical Limitations
              </h2>
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 text-xs sm:text-sm text-amber-900 dark:text-amber-200 space-y-2">
                <p><strong>1. Current Active Item Scope:</strong> InstaSaveMedia&apos;s Story handler intentionally surfaces only the first available active public Story item rather than bulk-dumping an entire account&apos;s Story history.</p>
                <p><strong>2. No Private or Close Friends Access:</strong> Stories from Private accounts, Close Friends lists, or accounts that restrict Story sharing cannot be accessed. InstaSaveMedia never prompts for login cookies or bypasses privacy restrictions.</p>
                <p><strong>3. Best Practice for Creators:</strong> If you want every Story frame you create preserved reliably, enable Instagram&apos;s built-in <em>Save Story to Archive / Camera Roll</em> setting in your Instagram app settings alongside using web backups for active public clips.</p>
              </div>
            </section>
          </>
        )}

        {/* ============================================================== */}
        {/* 4. INSTAGRAM HIGHLIGHTS GUIDE                                  */}
        {/* ============================================================== */}
        {currentPage === 'highlights-guide' && (
          <>
            <header className="border-b border-slate-100 dark:border-slate-800 pb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider mb-3">
                <Bookmark className="w-3.5 h-3.5" />
                <span>Scope &amp; Limitations Guide</span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Instagram Highlights Guide
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                Clear documentation on what Instagram Highlights are, current feature status on InstaSaveMedia, technical barriers, and how creators can back up Highlight content responsibly.
              </p>
            </header>

            <section className="space-y-4 text-sm leading-relaxed">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                What Are Instagram Highlights?
              </h2>
              <p>
                Instagram Highlights are curated collections of past Stories pinned beneath a user&apos;s profile bio so visitors can watch them beyond the standard 24-hour Story window. Highlight URLs typically look like <span className="font-mono text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">instagram.com/stories/highlights/ID/</span> or share shortlinks (<span className="font-mono text-xs">/s/...</span>).
              </p>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Current InstaSaveMedia Feature Status for Highlights</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  <strong>Important Transparency Note:</strong> The active InstaSaveMedia interface provides tabs for <strong>Video</strong>, <strong>Reels</strong>, <strong>Story</strong> (current active public Story), <strong>Photo</strong>, and <strong>Audio</strong>. It does <strong>not</strong> currently provide a dedicated Highlights batch-downloader tab or multi-chapter Highlight extractor, and <span className="font-mono text-xs">/s/</span> share redirects are frequently blocked without an authenticated Instagram session.
                </p>
              </div>

              <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">
                Why Highlights Have Strict Technical &amp; Policy Limitations
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Authentication Walls:</strong> Instagram increasingly restricts multi-frame Highlight endpoints to logged-in browser sessions. Because InstaSaveMedia never asks for your Instagram login or scrapes behind authentication walls, Highlight collections frequently return unavailable errors.</li>
                <li><strong>Batch Scraping Prevention:</strong> Automated bulk extraction of entire profile archives creates abuse and copyright risks. Restricting extraction strictly to individual authorized public URLs aligns with platform fairness and copyright responsibility.</li>
                <li><strong>Recommended Creator Backup Method:</strong> If you own an Instagram account and want to recover old Highlights you published, use Instagram&apos;s official <em>Account Center → Download Your Information</em> or your in-app <em>Story Archive</em>, where your original full-history Stories are stored safely by Meta for you.</li>
              </ul>

              <p>
                Need help with a different link type? Check our{' '}
                <a
                  href="/instagram-stories-guide"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('stories-guide');
                  }}
                  className="text-pink-600 dark:text-pink-400 underline font-semibold"
                >
                  Instagram Stories Guide
                </a>{' '}
                or{' '}
                <a
                  href="/troubleshooting"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('troubleshooting');
                  }}
                  className="text-pink-600 dark:text-pink-400 underline font-semibold"
                >
                  Troubleshooting Guide
                </a>
                .
              </p>
            </section>
          </>
        )}

        {/* ============================================================== */}
        {/* 5. INSTAGRAM PROFILE PHOTO GUIDE                               */}
        {/* ============================================================== */}
        {currentPage === 'profile-photo-guide' && (
          <>
            <header className="border-b border-slate-100 dark:border-slate-800 pb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider mb-3">
                <UserCheck className="w-3.5 h-3.5" />
                <span>Privacy &amp; Identity Guide</span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Instagram Profile Photo Guide
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                Honest information about Instagram profile picture (DP) handling, current limitations on InstaSaveMedia, personal privacy considerations, and responsible use.
              </p>
            </header>

            <section className="space-y-4 text-sm leading-relaxed">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Current Feature Availability</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  InstaSaveMedia does <strong>not</strong> offer a dedicated Profile Photo (DP) downloader tab in its active tool navigation, and our preview component focuses exclusively on public feed videos, Reels, Stories, photos, and audio. We avoid operating a standalone profile-avatar scraper to protect user privacy and reduce impersonation misuse.
                </p>
              </div>

              <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">
                Privacy, Impersonation &amp; Right-of-Publicity Risks
              </h2>
              <p>
                Unlike public creative posts shared for broad distribution, profile photos are frequently personal portraits, family photos, or brand trademarks used to identify real individuals and businesses. Downloading and reusing another person&apos;s profile photo without permission can raise:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><strong>Copyright Claims:</strong> Portrait photographers and graphic designers hold copyright over headshots and logos.</li>
                <li><strong>Impersonation Concerns:</strong> Re-uploading someone else&apos;s profile avatar on another account violates platform impersonation policies.</li>
                <li><strong>Personal Privacy:</strong> Even when an avatar appears next to a public username, harvesting personal photos without consent conflicts with responsible data handling.</li>
              </ul>

              <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">
                Responsible Ways to Recover Your Own Profile Photo
              </h2>
              <p>
                If you lost the original image file for your own brand logo or headshot, check your original camera roll backup or request a copy of your account archive through Meta&apos;s official <em>Accounts Center → Your Information and Permissions</em>. For authorized public media posts, return to our{' '}
                <a
                  href="/instagram-photo-downloader"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('photo-downloader');
                  }}
                  className="text-pink-600 dark:text-pink-400 underline font-semibold"
                >
                  Instagram Photo &amp; Post Downloader
                </a>
                .
              </p>
            </section>
          </>
        )}

        {/* ============================================================== */}
        {/* 6. COPYRIGHT AND RESPONSIBLE DOWNLOADING GUIDE                 */}
        {/* ============================================================== */}
        {currentPage === 'copyright-guide' && (
          <>
            <header className="border-b border-slate-100 dark:border-slate-800 pb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
                <Scale className="w-3.5 h-3.5" />
                <span>Creator Rights &amp; Ethics</span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Copyright and Responsible Downloading Guide
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                Essential guidance on copyright ownership, creator authorization, fair use limits, redistribution rules, and how InstaSaveMedia honors intellectual property rights.
              </p>
            </header>

            <section className="space-y-4 text-sm leading-relaxed">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                1. Publicly Accessible Does Not Mean Copyright-Free
              </h2>
              <p>
                A common misconception online is that any video, Reel, or photo viewable on a public profile is &quot;public domain.&quot; Under international copyright law, creative works receive automatic copyright protection the moment they are fixed in a digital file. Viewing a public post on Instagram grants you permission to watch it inside Instagram—it does <strong>not</strong> automatically grant permission to download, edit, repost, or monetize that media.
              </p>

              <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">
                2. When Downloading Is Appropriate
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Your Own Original Content:</strong> Backing up Reels, photos, videos, or Stories that you created and own.</li>
                <li><strong>Explicit Creator Permission:</strong> Saving a collaborator&apos;s, client&apos;s, or partner&apos;s public post when they have given you clear consent to archive or reuse the asset.</li>
                <li><strong>Explicit Open Licenses or Statutory Exceptions:</strong> Material clearly distributed under an open license (such as a permissive Creative Commons license allowing downloads) or narrow uses strictly recognized by applicable local copyright law (such as verified educational commentary or fair use, which depends on specific legal facts).</li>
              </ul>

              <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">
                3. Why Disclaimers Alone Do Not Legalize Unauthorized Downloads
              </h2>
              <p>
                Adding &quot;no copyright infringement intended&quot; or tagging a creator in a caption does <strong>not</strong> substitute for legal permission and does not make unauthorized redistribution lawful. If you wish to repost, compile, or commercialize someone else&apos;s work, always message the creator first and save proof of written permission.
              </p>

              <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">
                4. Independent Utility &amp; Creator Takedown Support
              </h2>
              <p>
                InstaSaveMedia is an independent technical tool with no affiliation to Meta Platforms, Inc. or Instagram. We do not host media libraries or bypass privacy controls, and we maintain a clear{' '}
                <a
                  href="/dmca"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('dmca');
                  }}
                  className="text-pink-600 dark:text-pink-400 underline font-semibold"
                >
                  DMCA &amp; Copyright Policy
                </a>{' '}
                where rights holders can request immediate URL blocking by emailing{' '}
                <a href="mailto:dmca@instasavemedia.com" className="font-mono text-pink-600 dark:text-pink-400 underline">
                  dmca@instasavemedia.com
                </a>.
              </p>
            </section>
          </>
        )}

        {/* ============================================================== */}
        {/* 7. TROUBLESHOOTING GUIDE                                       */}
        {/* ============================================================== */}
        {currentPage === 'troubleshooting' && (
          <>
            <header className="border-b border-slate-100 dark:border-slate-800 pb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3">
                <Wrench className="w-3.5 h-3.5" />
                <span>Diagnostics &amp; Solutions</span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Troubleshooting Guide
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                Step-by-step solutions for common errors, invalid URL formatting, unavailable posts, privacy blocks, and browser download issues on InstaSaveMedia.
              </p>
            </header>

            <section className="space-y-5 text-sm leading-relaxed">
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-2">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  1. &quot;Please enter a valid Instagram URL&quot;
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  <strong>Cause:</strong> Pasted text includes extra words before/after the link, belongs to a non-Instagram website, or points to an internal page like <span className="font-mono text-xs">/explore/</span> or <span className="font-mono text-xs">/direct/</span>.<br />
                  <strong>Fix:</strong> Copy only the direct URL starting with <span className="font-mono text-xs">https://www.instagram.com/...</span> pointing to a specific <span className="font-mono text-xs">/reel/</span>, <span className="font-mono text-xs">/p/</span>, <span className="font-mono text-xs">/tv/</span>, or <span className="font-mono text-xs">/stories/</span> link.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-2">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  2. &quot;This account or post is set to Private on Instagram&quot;
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  <strong>Cause:</strong> The target account is Private, restricted to followers, or requires an authenticated viewer session.<br />
                  <strong>Fix:</strong> InstaSaveMedia never bypasses privacy controls. If this is your own content, temporarily inspect whether the post is publicly accessible or export it directly from your Instagram Account Archive.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-2">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  3. &quot;Could not retrieve media&quot; / Unavailable Content
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  <strong>Cause:</strong> The post may have been deleted, archived, age-restricted, region-blocked, or the Story may have passed its 24-hour expiration.<br />
                  <strong>Fix:</strong> Open the exact URL in an incognito/private browser window without logging into Instagram. If Instagram itself asks you to log in before showing the media, third-party public tools cannot read it either.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-2">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  4. Unsupported URL Types (Highlights, Shop Links, Live Streams)
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  <strong>Cause:</strong> Ongoing live broadcasts, Instagram Shop listings, Direct Message clips, and most Highlights (<span className="font-mono text-xs">/stories/highlights/</span> or <span className="font-mono text-xs">/s/</span>) are unsupported.<br />
                  <strong>Fix:</strong> Use individual public post (<span className="font-mono text-xs">/p/</span>), Reel (<span className="font-mono text-xs">/reel/</span>), or active public Story links instead.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-2">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  5. Rate Limit (HTTP 429) or Network Timeout
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  <strong>Cause:</strong> Too many rapid requests from your connection or temporary upstream CDN throttling (our API limits bursts to 60 requests per minute per IP).<br />
                  <strong>Fix:</strong> Wait 15–60 seconds before retrying, and check that VPNs or strict content blockers are not interrupting requests to <span className="font-mono text-xs">/api/extract</span> or <span className="font-mono text-xs">/api/download/proxy</span>.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-2">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  6. Video Plays in Browser Instead of Saving on iPhone
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  <strong>Fix:</strong> On iOS Safari, open the <strong>Files</strong> app → <strong>Downloads</strong> folder to locate downloaded MP4/JPEG files, tap the file, tap the Share icon, and select <strong>Save Video</strong> or <strong>Save Image</strong> to move it into your Apple Photos library.
                </p>
              </div>

              <p className="pt-2">
                Still stuck? Reach our team on the{' '}
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('contact');
                  }}
                  className="text-pink-600 dark:text-pink-400 underline font-semibold"
                >
                  Contact Support
                </a>{' '}
                page with the error message you received.
              </p>
            </section>
          </>
        )}

        {/* ============================================================== */}
        {/* 8. DEDICATED FAQ PAGE                                          */}
        {/* ============================================================== */}
        {currentPage === 'faq' && (
          <>
            <header className="border-b border-slate-100 dark:border-slate-800 pb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 text-pink-600 dark:text-pink-400 text-xs font-bold uppercase tracking-wider mb-3">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Frequently Asked Questions</span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                InstaSaveMedia Frequently Asked Questions
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                Accurate answers explaining how InstaSaveMedia works, supported formats, privacy safeguards, permission requirements, troubleshooting, and copyright reporting.
              </p>
            </header>

            <section aria-label="Detailed Questions and Answers" className="space-y-3">
              {DEDICATED_FAQS.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                const panelId = `dedicated-faq-panel-${index}`;
                return (
                  <div
                    key={faq.question}
                    className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-850 overflow-hidden"
                  >
                    <h2 className="m-0">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                        className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-slate-900 dark:text-white text-sm sm:text-base cursor-pointer hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-5 h-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-pink-500' : ''
                          }`}
                        />
                      </button>
                    </h2>
                    {isOpen && (
                      <div
                        id={panelId}
                        className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/60 dark:border-slate-800 pt-3.5"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </section>

            <section className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Need more help? Explore our dedicated guides above.</span>
              </div>
              <a
                href="/dmca"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('dmca');
                }}
                className="inline-flex items-center gap-1 font-bold text-pink-600 dark:text-pink-400 hover:underline"
              >
                <span>Report a Copyright Concern</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </section>
          </>
        )}
      </article>
    </div>
  );
};
