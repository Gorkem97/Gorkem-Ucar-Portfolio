import React, { useState } from 'react';
import { Check, Copy, Download, Gamepad2, Github, Linkedin, Mail } from 'lucide-react';
import { CV_URL } from '../data/portfolioData';
import { getAssetUrl } from '../utils/assets';
import { useLang } from '../i18n';

/** Closing band: the one place for all contact details. */
export const Footer: React.FC = () => {
  const { t, content } = useLang();
  const { personalInfo } = content;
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

  const pill =
    'inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 text-white text-sm font-semibold hover:bg-white hover:text-ink transition-colors';

  return (
    <footer id="contact" className="bg-night text-white/75">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white">{t.contact.title}</h2>
        <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed">{t.contact.text}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-accent text-white text-sm font-bold hover:bg-white hover:text-ink transition-colors"
          >
            <Mail className="w-4 h-4" /> {personalInfo.email}
          </a>
          <button type="button" onClick={copyEmail} className={`${pill} cursor-pointer`}>
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? t.contact.copied : t.contact.copy}
          </button>
          <a href={getAssetUrl(CV_URL)} target="_blank" rel="noopener" className={pill}>
            <Download className="w-4 h-4" /> {t.contact.cv}
          </a>
          <a href={personalInfo.socialLinks.linkedin} target="_blank" rel="noreferrer" className={pill}>
            <Linkedin className="w-4 h-4" /> LinkedIn
          </a>
          <a href={personalInfo.socialLinks.github} target="_blank" rel="noreferrer" className={pill}>
            <Github className="w-4 h-4" /> GitHub
          </a>
          <a href={personalInfo.socialLinks.itchio} target="_blank" rel="noreferrer" className={pill}>
            <Gamepad2 className="w-4 h-4" /> itch.io
          </a>
        </div>

        <div className="mt-14 pt-6 border-t border-night-line flex flex-wrap justify-between gap-3 text-sm text-white/60">
          <span>
            © {new Date().getFullYear()} {personalInfo.name} · {personalInfo.location}
          </span>
          <a href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`} className="hover:text-white">
            {personalInfo.phone}
          </a>
        </div>
      </div>
    </footer>
  );
};
