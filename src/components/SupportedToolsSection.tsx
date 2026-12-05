import React from 'react';
import {
  Film,
  LayoutGrid,
  Video,
  Image as ImageIcon,
  Music,
  Clock,
  Bookmark,
  UserCheck,
  ArrowUpRight,
  ShieldCheck,
  Scale,
  CheckCircle2,
  XCircle,
  Wrench,
  BookOpen,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DownloadCategory, PageRoute } from '../types';

interface ToolGuideItem {
  category: DownloadCategory;
  targetRoute: Exclude<PageRoute, 'not-found'>;
  href: string;
  guideRoute: Exclude<PageRoute, 'not-found'>;
  guideHref: string;
  guideLabel: string;
  linkLabel: string;
  title: string;
  description: string;
  howTo: string;
  formats: string[];
  icon: React.FC<{ className?: string }>;
  accentClass: string;
}

const TOOL_GUIDES: ToolGuideItem[] = [
  {
    category: 'reels',
    targetRoute: 'reels-downloader',
    href: '/instagram-reels-downloader',
    guideRoute: 'reels-guide',
    guideHref: '/instagram-reels-guide',
    guideLabel: 'Read Reels Guide',
    linkLabel: 'Open Reels Tool',
    title: 'Instagram Reels Downloader',
    description:
      'Preview and save your own or authorized public Instagram Reels in clean MP4 format directly in mobile or desktop browsers without added watermarks.',
    howTo: 'Copy the public Reel URL via Share → Copy Link, paste above, preview playback, and save the MP4 file.',
    formats: ['MP4 Video', 'Browser Preview'],
    icon: Film,
    accentClass: 'bg-pink-500/10 text-pink-600 dark:text-pink-400',
  },
  {
    category: 'photo',
    targetRoute: 'photo-downloader',
    href: '/instagram-photo-downloader',
    guideRoute: 'photo-post-guide',
    guideHref: '/instagram-photo-post-guide',
    guideLabel: 'Read Post & Photo Guide',
    linkLabel: 'Open Post Tool',
    title: 'Instagram Post & Photo Downloader',
    description:
      'Archive single-frame public Instagram feed photos or multi-slide carousel posts in original publicly delivered JPEG resolution when you hold rights or permission.',
    howTo: 'Copy the /p/ post link from the three-dot menu, step through carousel slides, and download each JPEG cleanly.',
    formats: ['Original JPEG', 'Carousel Slides'],
    icon: LayoutGrid,
    accentClass: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
  },
  {
    category: 'video',
    targetRoute: 'video-downloader',
    href: '/instagram-video-downloader',
    guideRoute: 'reels-guide',
    guideHref: '/instagram-reels-guide',
    guideLabel: 'Read Video Tips',
    linkLabel: 'Open Video Tool',
    title: 'Instagram Video Downloader',
    description:
      'Download owner-authorized public Instagram feed videos as standard MP4 files compatible with iPhone, Android, Windows, and macOS media players.',
    howTo: 'Paste the public video link above, verify the preview inside the inline player, and download the MP4 stream.',
    formats: ['Standard MP4', 'Desktop & Mobile'],
    icon: Video,
    accentClass: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
  },
  {
    category: 'story',
    targetRoute: 'home',
    href: '/?tab=story',
    guideRoute: 'stories-guide',
    guideHref: '/instagram-stories-guide',
    guideLabel: 'Read Stories Guide',
    linkLabel: 'Open Story Tab',
    title: 'Instagram Story Downloader',
    description:
      'Preview and save the current active public Instagram Story you own or have permission to preserve before the 24-hour expiration window closes.',
    howTo: 'Select the Story tab, paste the public /stories/username/ link while active, and download the video or photo slide.',
    formats: ['Active Public Story', 'MP4 or JPEG'],
    icon: Clock,
    accentClass: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  },
  {
    category: 'audio',
    targetRoute: 'home',
    href: '/?tab=audio',
    guideRoute: 'copyright-guide',
    guideHref: '/copyright-guide',
    guideLabel: 'Check Audio Rights',
    linkLabel: 'Open Audio Tab',
    title: 'Instagram Audio Downloader',
    description:
      'Preview and save audio from public Reels and videos strictly where you originally created or hold licensing rights to the audio recording.',
    howTo: 'Switch to the Audio tab, paste an authorized public Reel link, preview playback, and download the audio file.',
    formats: ['Original Audio Stream', 'MP3 Output'],
    icon: Music,
    accentClass: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  },
];

export const SupportedToolsSection: React.FC = () => {
  const { setActiveTab, navigateTo } = useApp();

  const handleOpenTool = (e: React.MouseEvent, tool: ToolGuideItem) => {
    e.preventDefault();
    if (tool.targetRoute === 'home') {
      setActiveTab(tool.category);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigateTo(tool.targetRoute);
    }
  };

  return (
    <section
      aria-labelledby="supported-tools-heading"
      className="py-14 sm:py-20 px-4 max-w-6xl mx-auto border-t border-slate-200/60 dark:border-slate-800/60 space-y-14"
    >
      {/* Introduction to InstaSaveMedia */}
      <div className="max-w-4xl mx-auto text-center space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 text-xs font-semibold uppercase tracking-wider">
          <BookOpen className="w-3.5 h-3.5" />
          <span>About the Platform &amp; Workflow</span>
        </div>
        <h2
          id="supported-tools-heading"
          className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight"
        >
          About InstaSaveMedia &amp; Supported Tools
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          <strong>InstaSaveMedia</strong> is an independent, browser-based web utility designed for content creators, social media managers, educators, journalists, and everyday users who need a straightforward way to preview and save local backups of publicly accessible Instagram media that they created or hold permission to archive. Because everything runs directly inside modern desktop and mobile browsers without software installations or Instagram account logins, you stay in control of your credentials and device security.
        </p>
      </div>

      {/* Detailed Tool Cards with Step-by-Step Usage + Dedicated Guide Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {TOOL_GUIDES.map((tool) => {
          const Icon = tool.icon;
          return (
            <article
              key={tool.title}
              className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${tool.accentClass}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {tool.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3">
                  {tool.description}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl p-3 border border-slate-100 dark:border-slate-800/80">
                  <strong className="text-slate-700 dark:text-slate-300">How to use:</strong> {tool.howTo}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                <a
                  href={tool.guideHref}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(tool.guideRoute);
                  }}
                  className="text-slate-600 dark:text-slate-300 hover:text-pink-600 dark:hover:text-pink-400 font-semibold underline"
                >
                  {tool.guideLabel}
                </a>
                <a
                  href={tool.href}
                  onClick={(e) => handleOpenTool(e, tool)}
                  className="inline-flex items-center gap-1 font-semibold text-pink-600 dark:text-pink-400 hover:text-pink-700 dark:hover:text-pink-300 transition-colors shrink-0"
                >
                  <span>{tool.linkLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          );
        })}

        {/* Dedicated Guides Hub Card for Highlights & Profile Photos */}
        <article className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
          <div>
            <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 bg-slate-500/10 text-slate-600 dark:text-slate-300">
              <ImageIcon className="w-5 h-5" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-2">
              Highlights &amp; Profile Photo Scope
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3">
              InstaSaveMedia focuses on individual public posts, Reels, active Stories, and audio. Dedicated Highlights batch extraction and standalone Profile Photo (DP) scraping are not provided as active tabs due to login walls and privacy safeguards.
            </p>
          </div>
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
            <a
              href="/instagram-highlights-guide"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('highlights-guide');
              }}
              className="text-pink-600 dark:text-pink-400 hover:underline inline-flex items-center gap-1"
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Highlights Guide</span>
            </a>
            <a
              href="/instagram-profile-photo-guide"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('profile-photo-guide');
              }}
              className="text-pink-600 dark:text-pink-400 hover:underline inline-flex items-center gap-1"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Profile Photo Guide</span>
            </a>
          </div>
        </article>
      </div>

      {/* Supported vs Unsupported Scenarios & Technical Limitations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              Supported Public Scenarios
            </h3>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 list-disc pl-5 leading-relaxed">
            <li>Publicly accessible Instagram Reels (<span className="font-mono text-xs">/reel/</span>) and feed videos (<span className="font-mono text-xs">/p/</span>, <span className="font-mono text-xs">/tv/</span>) delivered in source MP4 quality.</li>
            <li>Public single-image posts and multi-slide carousels previewed slide by slide in original available JPEG resolution.</li>
            <li>Current active public Instagram Stories within their 24-hour visibility window.</li>
            <li>Browser preview and optional local browser download history stored only on your own device.</li>
          </ul>
        </div>

        <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400">
            <XCircle className="w-5 h-5 shrink-0" />
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              Unsupported Scenarios &amp; Limitations
            </h3>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 list-disc pl-5 leading-relaxed">
            <li><strong>Private Accounts &amp; Close Friends:</strong> Login walls and privacy restrictions are strictly respected and never bypassed.</li>
            <li><strong>Expired Stories, Live Streams &amp; DMs:</strong> Deleted posts, Direct Messages, and live broadcasts cannot be accessed.</li>
            <li><strong>Bulk Account &amp; Highlight Scraping:</strong> No bulk profile scraper or dedicated Highlights batch tab is provided.</li>
            <li><strong>Rate Limits &amp; Resolution Limits:</strong> Burst usage is rate-limited (60 requests/min), and output resolution depends on what Instagram serves publicly.</li>
          </ul>
        </div>
      </div>

      {/* Troubleshooting, Guides Hub & Compliance Callouts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2.5">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
            <Wrench className="w-5 h-5 shrink-0" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Troubleshooting Tips
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Seeing an invalid URL, unavailable media, or rate-limit message? Confirm the post loads in an incognito tab without login, wait a few seconds if throttled, or follow our step-by-step{' '}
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
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2.5">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="w-5 h-5 shrink-0" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Privacy &amp; Safe Handling
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            InstaSaveMedia never requests Instagram passwords, processes URLs transiently in memory, and does not host downloaded files on its servers. Review our{' '}
            <a
              href="/privacy-policy"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('privacy');
              }}
              className="text-pink-600 dark:text-pink-400 underline font-semibold"
            >
              Privacy Policy
            </a>{' '}
            and{' '}
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('about');
              }}
              className="text-pink-600 dark:text-pink-400 underline font-semibold"
            >
              About page
            </a>
            .
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2.5">
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
            <Scale className="w-5 h-5 shrink-0" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Copyright &amp; Responsible Use
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Public Instagram posts are still protected by copyright. Only save media you created, own, or hold permission to use. Read our{' '}
            <a
              href="/copyright-guide"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('copyright-guide');
              }}
              className="text-pink-600 dark:text-pink-400 underline font-semibold"
            >
              Copyright Guide
            </a>{' '}
            and{' '}
            <a
              href="/dmca"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('dmca');
              }}
              className="text-pink-600 dark:text-pink-400 underline font-semibold"
            >
              DMCA Policy
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
};
