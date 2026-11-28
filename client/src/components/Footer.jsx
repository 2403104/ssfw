import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { company } from '../data/company.js';

export default function Footer() {
  return (
    <footer id="contact" className="mt-20 border-t border-steel-200 dark:border-steel-700 bg-steel-50 dark:bg-steel-900">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-12 grid sm:grid-cols-2 md:grid-cols-4 gap-10">
        <div>
          <p className="font-semibold text-steel-900 dark:text-steel-50">{company.name}</p>
          <p className="mt-2 text-[13.5px] text-steel-500 dark:text-steel-400 leading-relaxed max-w-[28ch]">
            {company.tagline}
          </p>
        </div>

        <div>
          <p className="tick-label mb-3">WORKSHOP ADDRESS</p>
          <a
            href={company.address.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-start gap-2 text-[13.5px] text-steel-600 dark:text-steel-300 hover:text-spark-500 transition-colors"
          >
            <MapPin size={14} className="text-spark-500 mt-0.5 shrink-0" />
            <span>
              {company.address.line1}
              <br />
              {company.address.line2}
            </span>
          </a>
        </div>

        <div>
          <p className="tick-label mb-3">GET IN TOUCH</p>
          <div className="flex flex-col gap-2 text-[13.5px]">
            <a href={`tel:${company.phoneDial}`} className="flex items-center gap-2 text-steel-600 dark:text-steel-300 hover:text-spark-500 transition-colors">
              <Phone size={14} className="text-spark-500" /> {company.phoneDisplay}
            </a>
            <a href={company.whatsappUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-steel-600 dark:text-steel-300 hover:text-spark-500 transition-colors">
              <MessageCircle size={14} className="text-spark-500" /> WhatsApp
            </a>
            <a href={company.mailtoUrl} className="flex items-center gap-2 text-steel-600 dark:text-steel-300 hover:text-spark-500 transition-colors">
              <Mail size={14} className="text-spark-500" /> {company.email}
            </a>
          </div>
        </div>

        <div>
          <p className="tick-label mb-3">FOUNDER</p>
          <p className="text-[13.5px] text-steel-600 dark:text-steel-300">{company.owner.name}</p>
          <p className="text-[13.5px] text-steel-500 dark:text-steel-400">{company.owner.role}</p>
        </div>
      </div>

      <div className="border-t border-steel-200 dark:border-steel-700">
        <div className="max-w-6xl mx-auto px-6 md:px-10 h-14 flex items-center justify-between tick-label">
          <span>&copy; {new Date().getFullYear()} {company.name}. All rights reserved.</span>
          <span>Built &amp; maintained on the shop floor.</span>
        </div>
      </div>
    </footer>
  );
}
