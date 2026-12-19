import React, { useState } from 'react';
import { Check, Copy, Download, Gamepad2, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo, CV_URL } from '../data/portfolioData';
import { getAssetUrl } from '../utils/assets';

/** Closing band: the one place for contact details. */
export const Footer: React.FC = () => {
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

  const linkCls =
    'inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 text-white text-sm font-semibold hover:bg-white hover:text-[#1E232A] transition-colors';

  return (
    <footer id="contact" className="bg-[#1E232A] text-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-16 sm:py-20">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">Get in touch</h2>
        <p className="mt-3 max-w-xl text-base text-white/80 leading-relaxed">
          Open to internships and part-time roles in game or software development, in Turin or remote. Email is the fastest way to reach me.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F5AF38] text-[#1E232A] text-sm font-bold hover:bg-white transition-colors"
          >
            <Mail className="w-4 h-4" /> {personalInfo.email}
          </a>
          <button type="button" onClick={copyEmail} aria-label="Copy email address" className={`${linkCls} cursor-pointer`}>
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <a href={getAssetUrl(CV_URL)} target="_blank" rel="noopener" className={linkCls}>
            <Download className="w-4 h-4" /> CV (PDF)
          </a>
          <a href={personalInfo.socialLinks.github} target="_blank" rel="noreferrer" className={linkCls}>
            <Github className="w-4 h-4" /> GitHub
          </a>
          <a href={personalInfo.socialLinks.linkedin} target="_blank" rel="noreferrer" className={linkCls}>
            <Linkedin className="w-4 h-4" /> LinkedIn
          </a>
          <a href={personalInfo.socialLinks.itchio} target="_blank" rel="noreferrer" className={linkCls}>
            <Gamepad2 className="w-4 h-4" /> itch.io
          </a>
        </div>

        <div className="mt-14 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-sm text-white/60">
          <span>© {new Date().getFullYear()} {personalInfo.name} · {personalInfo.location}</span>
          <span>{personalInfo.phone}</span>
        </div>
      </div>
    </footer>
  );
};
