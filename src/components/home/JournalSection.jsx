import { useState } from 'react'
import {
  BookOpenCheck,
  Calendar,
  FileText,
  GraduationCap,
  Link2,
  Check,
  Mail,
  MessageCircle,
  Send,
  Share2,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Microscope,
  ScrollText,
  X,
  Printer,
} from 'lucide-react'
import { JOURNAL_META, JOURNAL_ARTICLES, SUBMISSION_GUIDELINES } from '../../data/journal'
import { EMAIL, WHATSAPP_URL } from '../../utils/constants'

export default function JournalSection({ setActiveTab, liveJournalArticles = [] }) {
  const [activeView, setActiveView] = useState('issue') // 'issue' | 'guidelines' | 'editorial'
  const [copied, setCopied] = useState(false)

  const mergedArticles = [
    ...liveJournalArticles.map((a) => ({
      id: a.id,
      type: `${a.category} (Verified Paper)`,
      pages: 'e-Ahead',
      title: a.titleHi,
      authors: a.authorRole ? `${a.author}, ${a.authorRole}` : a.author,
      abstract: a.summary,
      keywords: a.keywords?.length ? a.keywords : ['Clinical Paper', 'Homoeopathy'],
      blogSlug: a.slug,
    })),
    ...JOURNAL_ARTICLES,
  ]
  const [selectedReport, setSelectedReport] = useState(null)

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(JOURNAL_META.url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.prompt('Journal Link कॉपी करें:', JOURNAL_META.url)
    }
  }

  const handleShareWhatsApp = () => {
    const text =
      `*${JOURNAL_META.title} — ${JOURNAL_META.shortTag}*\n` +
      `(${JOURNAL_META.currentIssue.volume}, ${JOURNAL_META.currentIssue.issue} • ${JOURNAL_META.currentIssue.monthYear})\n\n` +
      `Editor-in-Chief: ${JOURNAL_META.editorInChief}\n\n` +
      `👉 Read Monthly e-Journal: ${JOURNAL_META.url}`
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank')
  }

  const journalSubmitMailto =
    `mailto:${EMAIL}?subject=${encodeURIComponent(
      'Article Submission — Research Journal of Homoeopathy (RJH)'
    )}&body=${encodeURIComponent(
      'Respected Dr. Rajesh Pathak,\n\nPlease find attached my research article / clinical case study for review and publication in Research Journal of Homoeopathy (RJH).\n\nAuthor Name:\nQualification / Designation:\nArticle Title:\nContact Number:\n'
    )}`

  return (
    <section className="py-8 sm:py-12 bg-gradient-to-b from-emerald-50/40 via-white to-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* E-Journal Academic Masthead Card */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-emerald-950 via-primary-950 to-slate-950 text-white shadow-2xl border border-amber-400/30 p-6 sm:p-10">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            {JOURNAL_META.coverImage && (
              <div className="w-40 sm:w-44 mx-auto lg:mx-0 flex-shrink-0 rounded-xl overflow-hidden border-2 border-amber-400/50 shadow-2xl bg-black">
                <img
                  src={JOURNAL_META.coverImage}
                  alt={JOURNAL_META.title}
                  className="w-full h-auto object-cover"
                  loading="eager"
                />
              </div>
            )}

            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-400 text-amber-950 shadow">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{JOURNAL_META.shortTag}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-emerald-200 border border-white/15">
                  <Calendar className="w-3.5 h-3.5 text-amber-300" />
                  <span>{JOURNAL_META.currentIssue.volume} • {JOURNAL_META.currentIssue.issue} • {JOURNAL_META.currentIssue.monthYear}</span>
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                {JOURNAL_META.title}
              </h2>
              <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
                {JOURNAL_META.subtitle} — Dedicated to clinical case documentation, Hahnemannian Organon studies,
                biostatistics-backed Materia Medica research, and mind-to-disease epigenetic exploration.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-emerald-200">
                <span className="flex items-center gap-1.5 font-semibold text-amber-300">
                  <ShieldCheck className="w-4 h-4" />
                  Editor-in-Chief: {JOURNAL_META.editorInChief}
                </span>
                <span className="flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-emerald-400" />
                  Assistant Professor (Research Methodology &amp; Biostatistics)
                </span>
              </div>
            </div>

            {/* Direct Link Share Actions */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 flex-shrink-0">
              <button
                onClick={handleShareWhatsApp}
                className="px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-xs sm:text-sm shadow-lg transition flex items-center justify-center gap-2"
              >
                <Share2 className="w-4 h-4" />
                <span>Share e-Journal on WhatsApp</span>
              </button>
              <button
                onClick={handleCopyUrl}
                className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm border border-white/20 transition flex items-center justify-center gap-2"
              >
                {copied ? <Check className="w-4 h-4 text-amber-300" /> : <Link2 className="w-4 h-4 text-amber-300" />}
                <span>{copied ? 'Journal Link Copied!' : 'Copy Direct Journal Link'}</span>
              </button>
              <button
                onClick={() => setActiveTab && setActiveTab('submit')}
                className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-bold text-xs sm:text-sm shadow transition flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Article / Paper Online</span>
              </button>
            </div>
          </div>

          <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-200/90">
            <span>Direct Portal URL: <strong className="text-amber-300 font-mono">{JOURNAL_META.url}</strong></span>
            <span>Publisher: <strong className="text-white">{JOURNAL_META.publisher}</strong></span>
          </div>
        </div>

        {/* Sub-navigation Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {[
            { id: 'issue', label: 'Current Issue (Dec 2026)', icon: FileText },
            { id: 'guidelines', label: 'Author Submission Guidelines', icon: ScrollText },
            { id: 'editorial', label: 'Editorial Scope & Policy', icon: Microscope },
          ].map((item) => {
            const Icon = item.icon
            const isActive = activeView === item.id
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 shadow-sm ${
                  isActive
                    ? 'bg-emerald-800 text-white ring-2 ring-emerald-500'
                    : 'bg-white text-gray-700 hover:bg-emerald-50 border border-gray-200'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-amber-300' : 'text-emerald-700'}`} />
                <span>{item.label}</span>
              </button>
            )
          })}
        </div>

        {/* VIEW 1: Current Issue Table of Contents */}
        {activeView === 'issue' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-emerald-200 p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  {JOURNAL_META.currentIssue.volume} • {JOURNAL_META.currentIssue.issue} • {JOURNAL_META.currentIssue.publishedDate}
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 mt-1">
                  Special Theme: {JOURNAL_META.currentIssue.theme}
                </h3>
              </div>
              <span className="px-3 py-1.5 rounded-lg bg-amber-50 text-amber-900 border border-amber-200 text-xs font-bold self-start sm:self-center whitespace-nowrap">
                {mergedArticles.length} Peer-Reviewed Monographs
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5">
              {mergedArticles.map((art, index) => (
                <article
                  key={art.id}
                  className="bg-white rounded-2xl border border-gray-200 hover:border-emerald-300 shadow-sm hover:shadow-md transition p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-900 text-white text-xs font-bold">
                        Paper #{index + 1}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold">
                        {art.type}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-gray-500 font-mono">{art.pages}</span>
                  </div>

                  <h4 className="text-lg sm:text-xl font-extrabold text-gray-900 leading-snug mb-2">
                    {art.title}
                  </h4>

                  <p className="text-xs font-semibold text-emerald-800 mb-3">
                    Author: {art.authors}
                  </p>

                  <p className="text-sm text-gray-700 leading-relaxed mb-4 bg-gray-50 p-4 rounded-xl border-l-4 border-emerald-600">
                    <strong className="text-gray-900">Abstract: </strong>
                    {art.abstract}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {art.keywords.map((kw) => (
                        <span
                          key={kw}
                          className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200 text-[11px] font-semibold"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>

                    {art.blogSlug && (
                      <button
                        onClick={() => setActiveTab && setActiveTab('blogs', art.blogSlug)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-sm transition"
                      >
                        <BookOpenCheck className="w-4 h-4" />
                        <span>Read Full Clinical Article (Health Blogs)</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {art.fullReport && (
                      <button
                        onClick={() => setSelectedReport(art)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold shadow-sm transition"
                      >
                        <FileText className="w-4 h-4 text-amber-300" />
                        <span>Read Full Clinical Case Report</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {art.bookLink && (
                      <button
                        onClick={() => setActiveTab && setActiveTab('books')}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-amber-950 text-xs font-bold shadow-sm transition"
                      >
                        <BookOpenCheck className="w-4 h-4" />
                        <span>Explore Clinical Desk Series</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 2: Author Submission Guidelines */}
        {activeView === 'guidelines' && (
          <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-10 shadow-sm space-y-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900">
                Call for Clinical Papers — Author Guidelines
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                Physicians, MD (Hom.) scholars, and classical researchers are invited to submit documented case studies and scientific reviews for upcoming monthly issues.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SUBMISSION_GUIDELINES.map((g) => (
                <div key={g.step} className="p-5 rounded-2xl bg-gray-50 border border-gray-200">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="w-6 h-6 rounded-full bg-emerald-800 text-white text-xs font-bold flex items-center justify-center">
                      {g.step}
                    </span>
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base">{g.title}</h4>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{g.desc}</p>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-sm text-emerald-950">
                <div className="font-bold">Editorial Desk Email:</div>
                <a href={`mailto:${EMAIL}`} className="text-emerald-700 font-semibold underline">
                  {EMAIL}
                </a>
              </div>
              <a
                href={journalSubmitMailto}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold shadow transition"
              >
                <Mail className="w-4 h-4" />
                <span>Submit Your Article via Email</span>
              </a>
            </div>
          </div>
        )}

        {/* VIEW 3: Editorial Scope */}
        {activeView === 'editorial' && (
          <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-10 shadow-sm space-y-5">
            <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900">
              Editorial Mission &amp; Research Scope
            </h3>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              Published monthly under <strong>{JOURNAL_META.publisher}</strong>, the{' '}
              <strong>Research Journal of Homoeopathy (Monthly e-Journal)</strong> bridges classical
              Hahnemannian philosophy (<em>Organon of Medicine</em> Aphorisms §1–291) with modern
              research methodology, cellular pathophysiology, psychoneuroimmunology, and biostatistical
              clinical verification.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
                <div className="text-xs font-bold text-emerald-800 uppercase mb-1">Publication Cadence</div>
                <div className="text-sm font-bold text-gray-900">{JOURNAL_META.frequency}</div>
              </div>
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
                <div className="text-xs font-bold text-amber-800 uppercase mb-1">Chief Editor</div>
                <div className="text-sm font-bold text-gray-900">{JOURNAL_META.editorInChief}</div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-bold text-slate-700 uppercase mb-1">Open Clinical Access</div>
                <div className="text-sm font-bold text-gray-900">Free Online e-Journal &amp; Research Portal</div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Clinical Consultation Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-emerald-900 to-primary-950 text-white p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-5">
          <div>
            <h3 className="text-lg sm:text-xl font-bold font-hindi">
              चिकित्सीय परामर्श या रिसर्च सहयोग के लिए जुड़ें
            </h3>
            <p className="text-xs sm:text-sm text-emerald-200 mt-1 font-hindi">
              {JOURNAL_META.editorInChief} • {JOURNAL_META.editorDesignation}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-xs sm:text-sm shadow flex items-center gap-2 transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Clinic Consultation</span>
            </a>
            <button
              onClick={() => setActiveTab && setActiveTab('blogs')}
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20 transition"
            >
              Read Health Blogs (स्वास्थ्य संदेश) →
            </button>
          </div>
        </div>
      </div>

      {/* Full Clinical Case Report Reader Modal */}
      {selectedReport && selectedReport.fullReport && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-emerald-200 overflow-hidden">
            {/* Modal Top Bar */}
            <div className="bg-emerald-950 text-white px-5 py-4 flex items-center justify-between gap-4 border-b border-amber-400/30">
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  {JOURNAL_META.title} • {JOURNAL_META.currentIssue.volume}, {JOURNAL_META.currentIssue.issue} ({JOURNAL_META.currentIssue.monthYear})
                </div>
                <div className="text-sm sm:text-base font-bold truncate">{selectedReport.type}</div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => window.print()}
                  className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-amber-950 text-xs font-bold flex items-center gap-1.5 transition"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Print / Save PDF</span>
                </button>
                <button
                  onClick={() => setSelectedReport(null)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
                  aria-label="Close case report"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Modal Scrollable Academic Body */}
            <div className="p-5 sm:p-8 overflow-y-auto space-y-6 text-gray-800 text-sm leading-relaxed">
              <div className="border-b border-gray-200 pb-4 space-y-2">
                <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 leading-snug">
                  {selectedReport.title}
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-emerald-800">
                  Prepared by: {selectedReport.authors}
                </p>
                <div className="flex flex-wrap gap-2 pt-1 text-xs">
                  <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-900 font-semibold border border-emerald-200">
                    Case Ref: {selectedReport.fullReport.caseMeta.caseId}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-amber-50 text-amber-900 font-semibold border border-amber-200">
                    OPD: {selectedReport.fullReport.caseMeta.opdDate} → Outcome: {selectedReport.fullReport.caseMeta.completionDate}
                  </span>
                </div>
              </div>

              <div className="bg-emerald-50/70 p-4 rounded-xl border-l-4 border-emerald-700">
                <div className="font-bold text-gray-900 mb-1">Abstract</div>
                <p>{selectedReport.abstract}</p>
              </div>

              <div>
                <h3 className="font-bold text-base text-emerald-950 mb-1.5">1. Introduction &amp; Clinical Context</h3>
                <p>{selectedReport.fullReport.introduction}</p>
              </div>

              <div>
                <h3 className="font-bold text-base text-emerald-950 mb-1.5">2. Presenting Complaints &amp; History</h3>
                <ul className="list-disc pl-5 space-y-1">
                  {selectedReport.fullReport.presentingComplaints.map((c, idx) => (
                    <li key={idx}>{c}</li>
                  ))}
                </ul>
              </div>

              <div className="overflow-x-auto">
                <h3 className="font-bold text-base text-emerald-950 mb-2">3. Symptom Evaluation (LSMC) &amp; Constitution</h3>
                <table className="w-full text-xs sm:text-sm border border-gray-200 rounded-lg overflow-hidden">
                  <thead className="bg-emerald-900 text-white text-left">
                    <tr>
                      <th className="p-2.5">Location</th>
                      <th className="p-2.5">Sensation</th>
                      <th className="p-2.5">Modalities</th>
                      <th className="p-2.5">Concomitant &amp; Mind</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-gray-50">
                      <td className="p-2.5 border-t">{selectedReport.fullReport.lsmc.location}</td>
                      <td className="p-2.5 border-t">{selectedReport.fullReport.lsmc.sensation}</td>
                      <td className="p-2.5 border-t">{selectedReport.fullReport.lsmc.modality}</td>
                      <td className="p-2.5 border-t">{selectedReport.fullReport.lsmc.concomitant}</td>
                    </tr>
                  </tbody>
                </table>
                <div className="mt-3 p-3.5 rounded-xl bg-gray-50 border border-gray-200 text-xs space-y-1">
                  <div><strong>Thermal &amp; Constitution:</strong> {selectedReport.fullReport.physicalAndVitals.thermalState} • {selectedReport.fullReport.physicalAndVitals.generalAppearance}</div>
                  <div><strong>Desires &amp; Habits:</strong> {selectedReport.fullReport.physicalAndVitals.desiresAndThirst}</div>
                  <div><strong>Vital Examination:</strong> {selectedReport.fullReport.physicalAndVitals.vitals}</div>
                  <div><strong>Systemic Findings:</strong> {selectedReport.fullReport.physicalAndVitals.systemic}</div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <h3 className="font-bold text-base text-emerald-950 mb-2">
                  4. Repertorization ({selectedReport.fullReport.caseMeta.repertoryUsed})
                </h3>
                <table className="w-full text-xs sm:text-sm border border-gray-200">
                  <thead className="bg-slate-800 text-white text-left">
                    <tr>
                      <th className="p-2">#</th>
                      <th className="p-2">Rubric Selected</th>
                      <th className="p-2">Chapter / Section</th>
                      <th className="p-2">Page No.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedReport.fullReport.repertoryTable.map((row, idx) => (
                      <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="p-2 border-t font-mono">{idx + 1}</td>
                        <td className="p-2 border-t">{row.symptom}</td>
                        <td className="p-2 border-t">{row.chapter}</td>
                        <td className="p-2 border-t font-mono">{row.page}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm space-y-1.5">
                  <div className="font-bold text-amber-950">Diagnosis &amp; Miasmatic Assessment</div>
                  <div><strong>Miasm:</strong> {selectedReport.fullReport.caseMeta.miasm}</div>
                  <div><strong>Final Diagnosis:</strong> {selectedReport.fullReport.caseMeta.finalDiagnosis}</div>
                  <div><strong>Remedies Scored:</strong></div>
                  <ul className="list-disc pl-4 space-y-0.5 text-xs">
                    {selectedReport.fullReport.remediesConsidered.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm space-y-1.5">
                  <div className="font-bold text-emerald-950">Selection of Simillimum &amp; Prescription</div>
                  <p>{selectedReport.fullReport.prescription}</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <h3 className="font-bold text-base text-emerald-950 mb-2">5. Chronological Follow-Up &amp; Clinical Recovery</h3>
                <table className="w-full text-xs sm:text-sm border border-gray-200">
                  <thead className="bg-emerald-900 text-white text-left">
                    <tr>
                      <th className="p-2.5">Date</th>
                      <th className="p-2.5">Clinical Follow-Up Observations</th>
                      <th className="p-2.5">Prescription / Management</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedReport.fullReport.followUps.map((f, idx) => (
                      <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="p-2.5 border-t font-mono whitespace-nowrap font-semibold">{f.date}</td>
                        <td className="p-2.5 border-t">{f.progress}</td>
                        <td className="p-2.5 border-t">{f.rx}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div>
                <h3 className="font-bold text-base text-emerald-950 mb-1.5">6. Bibliography &amp; References</h3>
                <ol className="list-decimal pl-5 space-y-0.5 text-xs text-gray-700">
                  {selectedReport.fullReport.references.map((ref, idx) => (
                    <li key={idx}>{ref}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
