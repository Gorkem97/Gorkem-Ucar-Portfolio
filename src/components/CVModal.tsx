import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Printer, 
  Mail, 
  Phone, 
  MapPin, 
  GraduationCap, 
  Award, 
  Code, 
  Gamepad2
} from 'lucide-react';
import { personalInfo, projectsData, timelineData, skillCategories, recognitionsData } from '../data/portfolioData';
import { getAssetUrl } from '../utils/assets';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CVModal: React.FC<CVModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6 bg-[#1E232A]/70 backdrop-blur-xs">
        
        {/* Backdrop */}
        <div className="fixed inset-0" onClick={onClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-[#EAE2D3] z-10 my-6"
        >
          {/* Top Bar for Modal Actions (Hidden in Print) */}
          <div className="p-4 sm:p-5 bg-[#FAF5EB] border-b border-[#EAE2D3] flex items-center justify-between print:hidden">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#235E63]" />
              <span className="font-bold text-sm sm:text-base text-[#1E232A]">
                Resume Preview (CV) • {personalInfo.name}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#235E63] hover:bg-[#1A4B50] text-white text-xs sm:text-sm font-bold rounded-full transition-colors shadow-xs cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / Save as PDF</span>
              </button>

              <button
                onClick={onClose}
                className="p-2 hover:bg-[#EAE2D3] text-[#737C8B] hover:text-[#1E232A] rounded-full transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable CV Content */}
          <div className="p-6 sm:p-10 max-h-[80vh] overflow-y-auto print:max-h-none print:overflow-visible text-[#1E232A] space-y-8 font-sans">
            
            {/* CV Header */}
            <div className="border-b-2 border-[#235E63] pb-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden bg-[#FAF5EB] border border-[#EAE2D3] shrink-0 hidden sm:block">
                    <img
                      src={getAssetUrl('/profile.jpg')}
                      alt={personalInfo.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h1 className="text-3xl font-extrabold text-[#1E232A] tracking-tight">
                      {personalInfo.name}
                    </h1>
                    <p className="text-sm font-bold text-[#235E63] mt-0.5">
                      {personalInfo.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:text-right text-xs text-[#737C8B] space-y-1">
                  <div className="flex sm:justify-end items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#235E63]" />
                    <span>{personalInfo.email}</span>
                  </div>
                  {personalInfo.phone && (
                    <div className="flex sm:justify-end items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#235E63]" />
                      <span>{personalInfo.phone}</span>
                    </div>
                  )}
                  <div className="flex sm:justify-end items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#235E63]" />
                    <span>{personalInfo.location}</span>
                  </div>
                  <div className="flex sm:justify-end items-center gap-2 pt-1 font-bold text-[#1E232A]">
                    <span>GitHub: github.com/Gorkem97</span>
                    <span>•</span>
                    <span>Itch.io: gorkemucar.itch.io</span>
                  </div>
                </div>
              </div>

              {/* Summary */}
              <p className="mt-4 text-xs sm:text-sm text-[#4A505C] leading-relaxed font-light">
                {personalInfo.bio} {personalInfo.status}.
              </p>
            </div>

            {/* Projects */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#235E63] flex items-center gap-2 mb-3">
                <Gamepad2 className="w-4 h-4" />
                <span>Projects</span>
              </h2>
              <div className="space-y-3">
                {projectsData.map((p) => (
                  <div key={p.id} className="p-4 rounded-2xl border border-[#EAE2D3] bg-[#FAF5EB]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <span className="font-bold text-sm text-[#1E232A]">
                        {p.title} <span className="font-normal text-[#737C8B]">· {p.categoryLabel}</span>
                      </span>
                      <span className="text-xs font-bold text-[#235E63] shrink-0">{p.year}</span>
                    </div>
                    <p className="text-xs text-[#4A505C] mt-1.5 font-light">{p.description}</p>
                    <p className="text-[11px] text-[#737C8B] mt-1.5">{p.techStack.join(' · ')}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience & Education */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#235E63] flex items-center gap-2 mb-3">
                <GraduationCap className="w-4 h-4" />
                <span>Experience &amp; Education</span>
              </h2>
              <div className="space-y-3">
                {timelineData.map((item) => (
                  <div key={item.id} className="bg-[#FAF5EB] p-4 rounded-2xl border border-[#EAE2D3]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <span className="font-bold text-sm text-[#1E232A]">
                        {item.organization} — {item.title}
                      </span>
                      <span className="text-xs font-bold text-[#235E63] shrink-0">{item.period}</span>
                    </div>
                    <p className="text-xs text-[#4A505C] mt-1.5 font-light">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills & Languages */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#235E63] flex items-center gap-2 mb-3">
                <Code className="w-4 h-4" />
                <span>Skills</span>
              </h2>
              <div className="space-y-2 text-xs">
                {skillCategories.map((cat) => (
                  <div key={cat.id} className="p-3 rounded-2xl bg-white border border-[#EAE2D3]">
                    <span className="font-bold text-[#1E232A]">{cat.name}: </span>
                    <span className="text-[#4A505C] font-light">
                      {cat.skills.map((s) => (cat.id === 'languages-spoken' ? `${s.name} (${s.level})` : s.name)).join(', ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Awards */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#235E63] flex items-center gap-2 mb-3">
                <Award className="w-4 h-4" />
                <span>Awards &amp; Certifications</span>
              </h2>
              <ul className="space-y-1.5 text-xs text-[#4A505C]">
                {recognitionsData.map((r) => (
                  <li key={r.id}>
                    <span className="font-bold text-[#1E232A]">{r.role}</span> · {r.name}{r.year ? ` (${r.year})` : ''}
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Bottom Bar in Modal */}
          <div className="p-4 bg-[#FAF5EB] border-t border-[#EAE2D3] flex items-center justify-between print:hidden">
            <span className="text-xs text-[#737C8B]">
              Curriculum Vitae • Görkem Uçar
            </span>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-white border border-[#EAE2D3] text-[#1E232A] text-xs font-bold rounded-full hover:bg-[#EAE2D3] cursor-pointer transition-colors shadow-xs"
            >
              Close
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
