import { useState } from 'react';
import { company } from '../data/company.js';

function initials(name) {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export default function About() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="about" className="max-w-6xl mx-auto px-6 md:px-10">
      <div className="grid md:grid-cols-[220px_1fr] gap-8 md:gap-12 items-start">
        <div className="flex md:flex-col items-center md:items-start gap-4">
          {!imgFailed ? (
            <img
              src="/logo.png"
              alt={company.owner.name}
              onError={() => setImgFailed(true)}
              className="h-24 w-24 md:h-40 md:w-40 object-cover border border-steel-200 dark:border-steel-700 grayscale hover:grayscale-0 transition-[filter] duration-500"
            />
          ) : (
            <div className="h-24 w-24 md:h-40 md:w-40 border border-steel-200 dark:border-steel-700 bg-steel-100 dark:bg-steel-800 grid place-items-center font-mono text-2xl text-steel-500">
              {initials(company.owner.name)}
            </div>
          )}
          <div className="md:mt-1">
            <p className="font-medium text-steel-900 dark:text-steel-50">{company.owner.name}</p>
            <p className="tick-label mt-1">{company.owner.role.toUpperCase()}</p>
          </div>
        </div>

        <div className="max-w-[64ch]">
          <p className="text-steel-600 dark:text-steel-300 leading-relaxed">{company.owner.bio}</p>
          <p className="mt-4 text-steel-500 dark:text-steel-400 leading-relaxed text-[15px]">
            Since {company.founded}, {company.name} has worked directly with contractors, architects
            and homeowners across Goa — from single-gate jobs to full structural frames. Every
            completed job is logged here with real site photos, so you can see the standard of work
            before you call.
          </p>
        </div>
      </div>
    </section>
    
  );
}
