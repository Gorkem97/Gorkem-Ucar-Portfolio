import React from 'react';
import { timelineData, recognitionsData, skillCategories } from '../data/portfolioData';
import { TimelineItem } from '../types';

const Entry: React.FC<{ item: TimelineItem }> = ({ item }) => (
  <li className="py-4 border-t border-[#EAE2D3] first:border-t-0 first:pt-0">
    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
      <h4 className="font-bold text-[#1E232A]">{item.title}</h4>
      <span className="text-sm text-[#4A505C] tabular-nums">{item.period}</span>
    </div>
    <p className="text-sm font-semibold text-[#1F5A63]">{item.organization}</p>
    <p className="mt-1.5 text-sm text-[#3A404B] leading-relaxed">{item.description}</p>
  </li>
);

const ColumnTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h3 className="text-sm font-bold text-[#C2532F] mb-4">{children}</h3>
);

/** Experience, education, awards and skills: the CV in one compact section. */
export const ExperienceTimeline: React.FC = () => {
  const work = timelineData.filter((t) => t.type === 'work' || t.type === 'project');
  const education = timelineData.filter((t) => t.type === 'education' || t.type === 'certification');

  return (
    <section id="experience" className="py-16 sm:py-20 border-t border-[#EAE2D3]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E232A] tracking-tight">Experience &amp; education</h2>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <ColumnTitle>Experience</ColumnTitle>
            <ul>{work.map((item) => <Entry key={item.id} item={item} />)}</ul>
          </div>

          <div>
            <ColumnTitle>Education</ColumnTitle>
            <ul>{education.map((item) => <Entry key={item.id} item={item} />)}</ul>

            <div className="mt-8">
              <ColumnTitle>Awards &amp; certifications</ColumnTitle>
              <ul className="space-y-2 text-sm text-[#3A404B]">
                {recognitionsData.map((r) => (
                  <li key={r.id}>
                    <span className="font-semibold text-[#1E232A]">{r.role}</span> · {r.name}
                    {r.year && <span className="text-[#4A505C]"> ({r.year})</span>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Skills as plain rows */}
        <div id="skills" className="mt-14 scroll-mt-28">
          <h3 className="text-2xl font-extrabold text-[#1E232A] tracking-tight">Skills</h3>
          <dl className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-16">
            {skillCategories.map((c) => (
              <div key={c.id} className="py-3 border-t border-[#EAE2D3] grid grid-cols-[8.5rem_minmax(0,1fr)] gap-4">
                <dt className="text-sm font-bold text-[#1E232A]">{c.name}</dt>
                <dd className="text-sm text-[#3A404B] leading-relaxed">{c.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};
