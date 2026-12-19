import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Check, Copy, Download, Gamepad2, Github, Linkedin } from 'lucide-react';
import { personalInfo, highlights, CV_URL } from '../data/portfolioData';
import { getAssetUrl } from '../utils/assets';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
});

export const Hero: React.FC = () => {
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

  return (
    <section id="home" className="relative pt-28 sm:pt-32 lg:pt-36 pb-14 sm:pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* ===== Text ===== */}
          <div className="lg:col-span-7">
            <motion.div {...fadeUp(0)} className="flex items-center gap-4">
              {/* Compact portrait for phones; the large one is in the right column on desktop. */}
              <img
                src={getAssetUrl('/profile.jpg')}
                alt="Görkem Uçar"
                className="lg:hidden w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-white shadow-md"
              />
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#EAE2D3] text-xs sm:text-sm font-semibold text-[#1E232A] shadow-xs">
                <span className="relative flex w-2 h-2">
                  <span className="absolute inset-0 rounded-full bg-[#2E9E6A] opacity-60 motion-safe:animate-ping" />
                  <span className="relative w-2 h-2 rounded-full bg-[#2E9E6A]" />
                </span>
                <span>
                  Open to internships<span className="hidden sm:inline"> &amp; part-time roles</span> · Turin
                </span>
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.08)}
              className="mt-6 sm:mt-8 text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#1E232A] tracking-tight leading-[1.02]"
            >
              Görkem Uçar
            </motion.h1>

            <motion.p {...fadeUp(0.14)} className="mt-3 text-xl sm:text-2xl font-bold text-[#1F5A63]">
              Unity &amp; Software Developer
            </motion.p>

            <motion.p {...fadeUp(0.2)} className="mt-5 max-w-xl text-base sm:text-lg text-[#3A404B] leading-relaxed">
              I build games and interactive 3D software in Unity &amp; C#. Right now I'm developing{' '}
              <a href="#works" className="font-semibold text-[#1E232A] underline decoration-[#F5AF38] decoration-2 underline-offset-4 hover:text-[#1F5A63]">
                CookLab
              </a>
              , a 3D industrial kitchen planner for a real client. Third-year Computer Engineering student at Politecnico di Torino.
            </motion.p>

            {/* Calls to action */}
            <motion.div {...fadeUp(0.26)} className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#works"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1E232A] hover:bg-[#1F5A63] text-white text-sm font-bold shadow-sm transition-colors"
              >
                See my work
                <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href={getAssetUrl(CV_URL)}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border-2 border-[#1E232A] text-[#1E232A] hover:bg-[#1E232A] hover:text-white text-sm font-bold transition-colors"
              >
                <Download className="w-4 h-4" />
                Download CV
              </a>
            </motion.div>

            {/* Contact row */}
            <motion.div {...fadeUp(0.32)} className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
              <span className="inline-flex items-center gap-1.5">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="font-semibold text-[#C2532F] hover:text-[#9E3F20] underline underline-offset-4"
                >
                  {personalInfo.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="p-1.5 rounded-full text-[#4A505C] hover:bg-white hover:text-[#1E232A] transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-[#2E9E6A]" /> : <Copy className="w-4 h-4" />}
                </button>
              </span>
              <a
                href={personalInfo.socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#1E232A] hover:text-[#1F5A63]"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a
                href={personalInfo.socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#1E232A] hover:text-[#1F5A63]"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
              <a
                href={personalInfo.socialLinks.itchio}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#1E232A] hover:text-[#1F5A63]"
              >
                <Gamepad2 className="w-4 h-4" /> itch.io
              </a>
            </motion.div>
          </div>

          {/* ===== Portrait (desktop) ===== */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="hidden lg:flex lg:col-span-5 justify-center"
          >
            <div className="relative">
              <div className="absolute -inset-6 rounded-[3rem] bg-[#1F5A63] rotate-3" aria-hidden="true" />
              <div className="absolute -bottom-4 -left-8 w-24 h-24 rounded-full bg-[#F5AF38]" aria-hidden="true" />
              <img
                src={getAssetUrl('/profile.jpg')}
                alt="Görkem Uçar"
                className="relative w-[340px] h-[420px] object-cover rounded-[2.5rem] border-4 border-white shadow-2xl"
              />
              <div className="absolute -right-6 bottom-8 flex items-center gap-3 pl-2 pr-4 py-2 rounded-2xl bg-white border border-[#EAE2D3] shadow-lg">
                <img
                  src={getAssetUrl('/polito.jpeg')}
                  alt=""
                  className="w-10 h-10 rounded-full object-cover border border-[#EAE2D3]"
                />
                <div className="leading-tight">
                  <div className="text-xs font-bold text-[#1E232A]">Politecnico di Torino</div>
                  <div className="text-xs text-[#4A505C]">B.Sc. Computer Eng. · 2027</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ===== Highlights strip ===== */}
        <motion.ul
          {...fadeUp(0.4)}
          className="mt-14 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-px rounded-3xl overflow-hidden border border-[#EAE2D3] bg-[#EAE2D3]"
        >
          {highlights.map((h) => (
            <li key={h.value} className="bg-white">
              <a href={h.href} className="block h-full p-5 sm:p-6 hover:bg-[#FFFBF3] transition-colors">
                <div className="text-xl sm:text-2xl font-extrabold font-heading text-[#1E232A]">{h.value}</div>
                <div className="mt-1 text-xs sm:text-sm text-[#4A505C] leading-snug">{h.label}</div>
              </a>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};
