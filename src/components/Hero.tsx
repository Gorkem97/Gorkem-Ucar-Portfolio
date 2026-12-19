import React, { useState } from 'react';
import { ArrowDown, Check, Copy, Download, Gamepad2, Github, Linkedin } from 'lucide-react';
import { CV_URL } from '../data/portfolioData';
import { getAssetUrl } from '../utils/assets';
import { useLang } from '../i18n';

export const Hero: React.FC = () => {
  const { t, content } = useLang();
  const { personalInfo, highlights } = content;
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard
      ?.writeText(personalInfo.email)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
  };

  const social = [
    { href: personalInfo.socialLinks.github, label: 'GitHub', Icon: Github },
    { href: personalInfo.socialLinks.linkedin, label: 'LinkedIn', Icon: Linkedin },
    { href: personalInfo.socialLinks.itchio, label: 'itch.io', Icon: Gamepad2 },
  ];

  return (
    <section id="home" className="bg-drafting border-b border-line pt-24 sm:pt-28 pb-12 sm:pb-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* ===== Text ===== */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4">
              <img
                src={getAssetUrl('/profile.jpg')}
                alt={t.hero.photoAlt}
                className="lg:hidden w-20 h-20 object-cover border-2 border-ink shadow-[5px_5px_0_var(--color-accent)]"
              />
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-ink/15 text-sm font-semibold text-ink">
                <span className="relative flex w-2 h-2 shrink-0" aria-hidden="true">
                  <span className="absolute inset-0 rounded-full bg-[#1f9d63] opacity-60 motion-safe:animate-ping" />
                  <span className="relative w-2 h-2 rounded-full bg-[#1f9d63]" />
                </span>
                <span className="sm:hidden">{t.hero.badgeShort}</span>
                <span className="hidden sm:inline">{t.hero.badge}</span>
              </span>
            </div>

            <h1 className="mt-6 sm:mt-8 text-5xl sm:text-7xl lg:text-[5.25rem] font-extrabold leading-[0.98]">
              Görkem Uçar
            </h1>
            <p className="mt-3 text-xl sm:text-2xl font-bold text-accent-ink [font-stretch:112%]">{t.hero.role}</p>

            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed">
              {t.hero.pitchBefore}
              <a href="#works" className="font-bold text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-ink">
                CookLab
              </a>
              {t.hero.pitchAfter}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#works"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-ink text-white text-sm font-bold hover:bg-accent transition-colors"
              >
                {t.hero.seeWork} <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href={getAssetUrl(CV_URL)}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border-2 border-ink text-ink bg-card text-sm font-bold hover:bg-ink hover:text-white transition-colors"
              >
                <Download className="w-4 h-4" /> {t.hero.downloadCv}
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <span className="inline-flex items-center gap-1">
                <a href={`mailto:${personalInfo.email}`} className="font-semibold text-accent-ink underline underline-offset-4 hover:text-ink">
                  {personalInfo.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={t.hero.copyEmail}
                  className="p-2 rounded-full text-mute hover:text-ink hover:bg-card cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-[#1f9d63]" /> : <Copy className="w-4 h-4" />}
                </button>
              </span>
              {social.map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 py-1 font-semibold text-ink hover:text-accent-ink">
                  <Icon className="w-4 h-4" /> {label}
                </a>
              ))}
            </div>
          </div>

          {/* ===== Portrait with a drawing title block (desktop) ===== */}
          <figure className="hidden lg:block lg:col-span-5 justify-self-end w-full max-w-[380px]">
            <div className="relative">
              <div className="absolute inset-0 translate-x-3 translate-y-3 bg-accent" aria-hidden="true" />
              <img
                src={getAssetUrl('/profile.jpg')}
                alt={t.hero.photoAlt}
                className="relative w-full aspect-square object-cover border-2 border-ink"
              />
            </div>
            <figcaption className="mt-6 grid grid-cols-2 border-2 border-ink bg-card text-xs">
              <span className="px-3 py-2 border-r border-b border-ink font-bold text-ink">{personalInfo.name}</span>
              <span className="px-3 py-2 border-b border-ink text-ink-2">{personalInfo.location}</span>
              <span className="px-3 py-2 border-r border-ink font-bold text-ink">Politecnico di Torino</span>
              <span className="px-3 py-2 text-ink-2">{t.hero.degree}</span>
            </figcaption>
          </figure>
        </div>

        {/* ===== Highlights ===== */}
        <ul className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 border-2 border-ink bg-card">
          {highlights.map((h, i) => (
            <li
              key={h.value}
              className={`${i % 2 ? 'border-l' : ''} ${i >= 2 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''} border-ink`}
            >
              <a href={h.href} className="block h-full p-4 sm:p-5 hover:bg-paper transition-colors">
                <span className="block text-xl sm:text-2xl font-extrabold text-ink [font-stretch:112%]">{h.value}</span>
                <span className="mt-1 block text-xs sm:text-sm leading-snug">{h.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
