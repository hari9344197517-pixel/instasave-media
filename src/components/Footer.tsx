import React from 'react';
import { Download, ShieldCheck, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DownloadCategory } from '../types';

export const Footer: React.FC = () => {
  const { setActiveTab, setOpenModal, navigateTo, setCookieSettingsOpen, t } = useApp();

  const handleToolClick = (cat: DownloadCategory) => {
    setActiveTab(cat);
    navigateTo('home');
  };

  return (
    <footer className="w-full border-t border-slate-200/80 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md pt-12 pb-10 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 mb-10">
          {/* Brand Info */}
          <div className="sm:col-span-2 lg:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 via-pink-500 to-indigo-600 flex items-center justify-center shadow-md shadow-pink-500/20">
                <Download className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-extrabold bg-gradient-to-r from-violet-600 via-pink-600 to-indigo-600 dark:from-violet-400 dark:via-pink-400 dark:to-indigo-300 bg-clip-text text-transparent">
                INSTASAVE MEDIA
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
              Web utility to preview and save authorized public Instagram videos, reels, stories, photos, and audio tracks in high definition.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>HTTPS Encrypted • Free Tool • Public Media Only</span>
            </div>
          </div>

          {/* Column 1: Download Tools */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              Media Tools
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a
                  href="/instagram-video-downloader"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('video-downloader');
                  }}
                  className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors cursor-pointer"
                >
                  {t.tab_video} Downloader
                </a>
              </li>
              <li>
                <a
                  href="/instagram-reels-downloader"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('reels-downloader');
                  }}
                  className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors cursor-pointer"
                >
                  {t.tab_reels} Downloader
                </a>
              </li>
              <li>
                <a
                  href="/?tab=story"
                  onClick={(e) => {
                    e.preventDefault();
                    handleToolClick('story');
                  }}
                  className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors cursor-pointer"
                >
                  {t.tab_story} Downloader
                </a>
              </li>
              <li>
                <a
                  href="/instagram-photo-downloader"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('photo-downloader');
                  }}
                  className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors cursor-pointer"
                >
                  {t.tab_photo} Downloader
                </a>
              </li>
              <li>
                <a
                  href="/?tab=audio"
                  onClick={(e) => {
                    e.preventDefault();
                    handleToolClick('audio');
                  }}
                  className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors cursor-pointer"
                >
                  {t.tab_audio} Downloader
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: User Guides */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              User Guides
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a
                  href="/instagram-reels-guide"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('reels-guide');
                  }}
                  className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
                >
                  Reels Saving Guide
                </a>
              </li>
              <li>
                <a
                  href="/instagram-photo-post-guide"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('photo-post-guide');
                  }}
                  className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
                >
                  Photo &amp; Post Guide
                </a>
              </li>
              <li>
                <a
                  href="/instagram-stories-guide"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('stories-guide');
                  }}
                  className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
                >
                  Stories Guide
                </a>
              </li>
              <li>
                <a
                  href="/instagram-highlights-guide"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('highlights-guide');
                  }}
                  className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
                >
                  Highlights Scope
                </a>
              </li>
              <li>
                <a
                  href="/instagram-profile-photo-guide"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('profile-photo-guide');
                  }}
                  className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
                >
                  Profile Photo Guide
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources & Quick Links */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              Resources
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a
                  href="/#how-it-works"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('home', '#how-it-works');
                  }}
                  className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
                >
                  {t.howItWorksTitle}
                </a>
              </li>
              <li>
                <a
                  href="/troubleshooting"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('troubleshooting');
                  }}
                  className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
                >
                  Troubleshooting Guide
                </a>
              </li>
              <li>
                <a
                  href="/copyright-guide"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('copyright-guide');
                  }}
                  className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
                >
                  Copyright &amp; Ethics
                </a>
              </li>
              <li>
                <a
                  href="/faq"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('faq');
                  }}
                  className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
                >
                  {t.faqTitle}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setOpenModal('history')}
                  className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors cursor-pointer"
                >
                  {t.historyTitle}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setOpenModal('share')}
                  className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors cursor-pointer"
                >
                  {t.shareWebsite}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setCookieSettingsOpen(true)}
                  className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors cursor-pointer"
                >
                  Cookie Settings
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Support */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              Legal &amp; Support
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a
                  href="/privacy-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('privacy');
                  }}
                  className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
                >
                  {t.privacyPolicy}
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('terms');
                  }}
                  className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
                >
                  {t.termsConditions}
                </a>
              </li>
              <li>
                <a
                  href="/dmca"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('dmca');
                  }}
                  className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
                >
                  {t.dmcaPolicy}
                </a>
              </li>
              <li>
                <a
                  href="/dmca"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('dmca');
                  }}
                  className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors font-medium"
                >
                  Report Content
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('about');
                  }}
                  className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
                >
                  {t.aboutUs}
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('contact');
                  }}
                  className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors inline-flex items-center gap-1.5"
                  title="Contact Support on Email or WhatsApp (+91 7092145312)"
                >
                  <span>{t.contactUs}</span>
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    WhatsApp
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Platform Legal Disclaimer */}
        <div className="pt-6 border-t border-slate-200/60 dark:border-slate-800/60 text-[11px] text-slate-500 dark:text-slate-500 leading-relaxed text-center sm:text-left mb-6">
          <p>
            <strong>Disclaimer:</strong> InstaSave Media is not affiliated with, endorsed by, or officially connected with Instagram or Meta Platforms, Inc. InstaSave Media does not host, clone, or store copyrighted video or audio content on its servers. Public content is not automatically copyright-free; users are solely responsible for ensuring they own or hold authorization to save any content.
          </p>
        </div>

        {/* Bottom Bar: Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400 pt-4 border-t border-slate-100 dark:border-slate-800/40">
          <div>
            © {new Date().getFullYear()} InstaSave Media (instasavemedia.com). {t.allRightsReserved}
          </div>
          <div className="flex items-center gap-1">
            <span>Built with privacy, security &amp; creator respect</span>
            <Heart className="w-3.5 h-3.5 text-pink-500 inline fill-pink-500" />
          </div>
        </div>
      </div>
    </footer>
  );
};
