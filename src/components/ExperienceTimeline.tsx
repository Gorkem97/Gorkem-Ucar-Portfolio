import React from 'react';
import { TimelineItem } from '../types';
import { useLang } from '../i18n';

const Entry: React.FC<{ item: TimelineItem }> = ({ item }) => (
  <li className="py-5 border-t border-line first:border-t-2 first:border-ink">
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <h4 className="text-lg font-bold">{item.title}</h4>
      <span className="text-sm text-mute tabular-nums">{item.period}</span>
    </div>
    <p className="text-sm font-semibold text-accent-ink">{item.organization}</p>
    <p className="mt-2 text-[15px] leading-relaxed">{item.description}</p>
  </li>
);

const ColumnTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h3 className="mb-3 text-sm font-bold text-ink">{children}</h3>
);

/** Experience, education, awards and skills: the CV in one compact section. */
export const ExperienceTimeline: React.FC = () => {
  const { t, content } = useLang();
  const work = content.timeline.filter((i) => i.type === 'work');
  const education = content.timeline.filter((i) => i.type === 'education');

  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold">{t.experience.title}</h2>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <ColumnTitle>{t.experience.experience}</ColumnTitle>
            <ul>
              {work.map((item) => (
                <Entry key={item.id} item={item} />
              ))}
            </ul>
          </div>

          <div>
            <ColumnTitle>{t.experience.education}</ColumnTitle>
            <ul>
              {education.map((item) => (
                <Entry key={item.id} item={item} />
              ))}
            </ul>

            <div className="mt-10">
              <ColumnTitle>{t.experience.awards}</ColumnTitle>
              <ul className="border-t-2 border-ink">
                {content.recognitions.map((r) => (
                  <li key={r.id} className="py-3 border-b border-line text-[15px] flex flex-wrap justify-between gap-x-4">
                    <span>
                      <span className="font-bold text-ink">{r.role}</span> · {r.name}
                    </span>
                    {r.year && <span className="text-sm text-mute tabular-nums">{r.year}</span>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div id="skills" className="mt-16">
          <h3 className="text-2xl font-extrabold">{t.experience.skills}</h3>
          <dl className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-16 border-t-2 border-ink">
            {content.skills.map((c) => (
              <div key={c.id} className="py-4 border-b border-line grid grid-cols-[9rem_minmax(0,1fr)] gap-4">
                <dt className="text-sm font-bold text-ink">{c.name}</dt>
                <dd className="text-[15px] leading-relaxed">{c.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};
