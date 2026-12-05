import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface FaqItem {
  question: string;
  answer: string;
}

export const FaqSection: React.FC = () => {
  const { t, navigateTo } = useApp();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      question: 'How does InstaSaveMedia work?',
      answer:
        'Paste a publicly accessible Instagram Reel, feed post, video, or active Story URL into the input bar and click Download. InstaSaveMedia validates the link structure against security checks, looks up the publicly reachable media stream, displays a browser preview, and delivers authorized MP4, JPEG, or audio files directly to your device without saving files on our servers.',
    },
    {
      question: 'Which content types are supported and unsupported?',
      answer:
        'Active tabs support public Videos (/p/ and /tv/), Reels (/reel/ and /reels/), current active Stories (/stories/), single Photos and multi-slide Carousels (/p/), and extracted Audio from public Reels. Private accounts, Close Friends Stories, Direct Messages, ongoing live streams, bulk profile scraping, dedicated Highlights batch archives, and standalone Profile Photo (DP) downloads are not supported.',
    },
    {
      question: 'Does InstaSaveMedia require an Instagram password?',
      answer:
        'No. InstaSaveMedia never asks for your Instagram username, password, or session cookies, and does not require account registration.',
    },
    {
      question: 'Can private Instagram content be downloaded?',
      answer:
        'No. In strict respect for user privacy and technical access controls, InstaSaveMedia cannot access private profiles, bypass login walls, or retrieve restricted content.',
    },
    {
      question: 'Why might a link not work or a download fail?',
      answer:
        'Common causes include Private account settings, a deleted or expired 24-hour Story, an unsupported link (like Highlights or /explore/), expired CDN media signatures, or rate limiting (60 requests per minute). Try opening the link in a logged-out browser window or visit our Troubleshooting Guide for detailed fixes.',
    },
    {
      question: 'Can users download content created by others, and what permissions are required?',
      answer:
        'Only if you hold explicit authorization, a valid license, or a verified statutory exception under applicable law. Publicly visible Instagram posts remain protected by copyright—crediting a creator or adding a disclaimer does not replace permission from the rights holder.',
    },
    {
      question: 'How is user privacy handled?',
      answer:
        'Submitted links are handled transiently in memory during your request and omitted from application query logs. Your theme, language, cookie choices, and optional download history remain strictly in your own browser storage.',
    },
    {
      question: 'How can copyright owners report unauthorized use?',
      answer:
        'Rights holders can submit a removal request via our DMCA & Copyright Policy page (/dmca) or email dmca@instasavemedia.com with the exact Instagram URLs to have them blocked promptly.',
    },
  ];

  return (
    <section id="faq" className="py-14 sm:py-20 px-4 max-w-4xl mx-auto border-t border-slate-200/60 dark:border-slate-800/60">
      <div className="text-center mb-10 sm:mb-14">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/10 text-pink-600 dark:text-pink-400 text-xs font-semibold uppercase tracking-wider mb-3">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Knowledge Base</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
          {t.faqTitle}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
          {t.faqSubtitle}
        </p>
      </div>

      <div className="space-y-3.5">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${index}`;
          return (
            <div
              key={index}
              className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-850 overflow-hidden transition-colors"
            >
              <h3 className="m-0">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-slate-900 dark:text-white text-sm sm:text-base cursor-pointer hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-pink-500' : ''
                    }`}
                  />
                </button>
              </h3>

              {isOpen && (
                <div
                  id={panelId}
                  className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800/80 pt-3.5"
                >
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 text-center">
        <a
          href="/faq"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('faq');
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-pink-400 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 hover:text-pink-600 dark:hover:text-pink-400 transition-colors shadow-xs"
        >
          <span>View Complete FAQ &amp; Documentation</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};
