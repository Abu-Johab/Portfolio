import { Link } from 'react-router-dom';
import { MapPin, Code2, GraduationCap, BookOpen, Database, Sparkles, ExternalLink, Mail, Github, Linkedin, Download } from 'lucide-react';
import { profile, publications, underReview, datasetCreations } from '@/data/portfolio';
import { getAssetUrl } from '@/utils/assets';

export default function Hero() {
  const journalCount = publications.filter((p) => p.type === 'Journal').length;
  const conferenceCount = publications.filter((p) => p.type === 'Conference').length;

  return (
    <section id="home" className="pt-28 sm:pt-36 pb-14 sm:pb-18 bg-gradient-to-b from-sky-100/90 via-sky-50 to-blue-100/60 border-b border-sky-200/80 relative overflow-hidden">
      {/* Soft Ambient Hero Glows */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-sky-300/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 left-10 w-80 h-80 bg-blue-300/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 lg:gap-10 items-center">
            <div className="space-y-5">
              {/* Main Title & Institution */}
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-sky-800 text-xs font-bold border border-sky-200 shadow-xs">
                  <Sparkles size={13} className="text-sky-600" /> Academic & Machine Learning Portfolio
                </span>
                <h1 className="font-['Sora'] text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                  {profile.name}
                </h1>
                <p className="text-lg sm:text-xl text-sky-800 font-['Sora'] font-semibold">
                  {profile.title}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 font-medium flex flex-wrap items-center gap-2 pt-1">
                  <span className="inline-flex items-center gap-1.5 text-slate-800 font-semibold bg-white px-3 py-1 rounded-lg border border-sky-200/80 shadow-xs">
                    <GraduationCap size={16} className="text-sky-600" /> {profile.university}
                  </span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 text-slate-700 bg-white px-3 py-1 rounded-lg border border-sky-200/80 shadow-xs">
                    <MapPin size={15} className="text-sky-600" /> {profile.location}
                  </span>
                </p>
              </div>

              {/* Research Bio */}
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal max-w-3xl bg-white/95 p-4 rounded-2xl border border-sky-200/80 shadow-xs">
                {profile.tagline}
              </p>

              {/* Verified Portal Direct Buttons */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {profile.scholar && (
                  <a
                    href={profile.scholar}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-white hover:bg-sky-50 text-slate-800 hover:text-sky-800 text-xs font-bold transition-all inline-flex items-center gap-1.5 border border-sky-200 shadow-xs hover:border-sky-300 hover:shadow-sky-100/60"
                  >
                    <GraduationCap size={15} className="text-sky-600" />
                    <span>Google Scholar</span>
                    <ExternalLink size={12} className="text-slate-400" />
                  </a>
                )}
                {profile.researchgate && (
                  <a
                    href={profile.researchgate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-white hover:bg-emerald-50 text-slate-800 hover:text-emerald-800 text-xs font-bold transition-all inline-flex items-center gap-1.5 border border-sky-200 shadow-xs hover:border-emerald-300 hover:shadow-emerald-100/60"
                  >
                    <BookOpen size={15} className="text-emerald-600" />
                    <span>ResearchGate</span>
                    <ExternalLink size={12} className="text-slate-400" />
                  </a>
                )}
                {profile.kaggle && (
                  <a
                    href={profile.kaggle}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-white hover:bg-sky-50 text-slate-800 hover:text-sky-800 text-xs font-bold transition-all inline-flex items-center gap-1.5 border border-sky-200 shadow-xs hover:border-sky-300 hover:shadow-sky-100/60"
                  >
                    <Database size={15} className="text-sky-600" />
                    <span>Kaggle</span>
                    <ExternalLink size={12} className="text-slate-400" />
                  </a>
                )}
                {profile.github && (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-white hover:bg-sky-50 text-slate-800 hover:text-sky-800 text-xs font-bold transition-all inline-flex items-center gap-1.5 border border-sky-200 shadow-xs hover:border-sky-300 hover:shadow-sky-100/60"
                  >
                    <Github size={15} className="text-slate-700" />
                    <span>GitHub</span>
                    <ExternalLink size={12} className="text-slate-400" />
                  </a>
                )}
                {profile.linkedin && (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-white hover:bg-blue-50 text-slate-800 hover:text-blue-800 text-xs font-bold transition-all inline-flex items-center gap-1.5 border border-sky-200 shadow-xs hover:border-sky-300 hover:shadow-sky-100/60"
                  >
                    <Linkedin size={15} className="text-blue-600" />
                    <span>LinkedIn</span>
                    <ExternalLink size={12} className="text-slate-400" />
                  </a>
                )}
                {profile.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    className="px-3.5 py-2 rounded-xl bg-white hover:bg-red-50 text-slate-800 hover:text-red-700 text-xs font-bold transition-all inline-flex items-center gap-1.5 border border-sky-200 shadow-xs hover:border-red-200"
                  >
                    <Mail size={15} className="text-red-500" />
                    <span>Email Contact</span>
                  </a>
                )}
                <a
                  href={getAssetUrl('/certificates/Abu_Johab_CV.pdf')}
                  download="Abu_Johab_CV.pdf"
                  className="px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-all inline-flex items-center gap-1.5 border border-sky-600 shadow-xs"
                >
                  <Download size={15} />
                  <span>Download CV</span>
                </a>
              </div>
            </div>

            {/* Right-side Profile Image */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative w-56 h-64 sm:w-64 sm:h-72 lg:w-72 lg:h-80 rounded-3xl overflow-hidden border-2 border-white shadow-xl ring-1 ring-sky-200/90 bg-white">
                <img
                  src={getAssetUrl('/certificates/Abu_johab_img.jpeg')}
                  alt={profile.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Minimal Academic Metrics Pill Box */}
          <div className="pt-4 border-t border-sky-200/70">
            <div className="bg-white/95 border border-sky-200/90 p-4 rounded-2xl shadow-xs flex flex-wrap items-center justify-between gap-y-3 gap-x-6 text-xs text-slate-700 font-semibold">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center">
                  <BookOpen size={15} />
                </div>
                <span><strong className="text-slate-900 font-extrabold text-sm">{journalCount}</strong> Journal Papers</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
                  <BookOpen size={15} />
                </div>
                <span><strong className="text-slate-900 font-extrabold text-sm">{conferenceCount}+</strong> Conference Papers</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
                  <Sparkles size={15} />
                </div>
                <span><strong className="text-slate-900 font-extrabold text-sm">{underReview.length}</strong> Under Review</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center">
                  <Database size={15} />
                </div>
                <span><strong className="text-slate-900 font-extrabold text-sm">{datasetCreations.length}</strong> Mendeley Datasets</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <GraduationCap size={15} />
                </div>
                <span><strong className="text-slate-900 font-extrabold text-sm">3.70 / 4.00</strong> CGPA</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
