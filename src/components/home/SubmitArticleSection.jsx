import { useState } from 'react'
import {
  Send,
  Upload,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  FileText,
  User,
  Mail,
  Phone,
  Sparkles,
  ArrowLeft,
  ShieldCheck,
} from 'lucide-react'
import {
  compressImageToDataUrl,
  submitAuthorArticle,
} from '../../services/articlesService'
import { isFirebaseConfigured } from '../../lib/firebase'
import { EMAIL } from '../../utils/constants'

const INITIAL_FORM = {
  targetType: 'blog',
  authorName: '',
  authorQualification: '',
  authorCity: '',
  authorEmail: '',
  authorPhone: '',
  title: '',
  category: 'Metabolic & Lifestyle Health',
  exactQuote: '',
  summary: '',
  bodyText: '',
  keywords: '',
  imageUrl: '',
}

export default function SubmitArticleSection({ setActiveTab }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [uploadingImg, setUploadingImg] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [submittedInfo, setSubmittedInfo] = useState(null)

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleImageFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setError('')
    setUploadingImg(true)
    try {
      const dataUrl = await compressImageToDataUrl(file)
      setForm((prev) => ({ ...prev, imageUrl: dataUrl }))
    } catch (err) {
      setError(err.message || 'Image upload error')
    } finally {
      setUploadingImg(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.authorName.trim() || !form.authorEmail.trim() || !form.title.trim() || !form.summary.trim() || !form.bodyText.trim()) {
      setError('कृपया अपना नाम, ईमेल, लेख का शीर्षक, सारांश और पूरा लेख भरें।')
      return
    }
    setSubmitting(true)
    try {
      const res = await submitAuthorArticle(form, 'pending')
      setSubmittedInfo({ ...res, title: form.title, targetType: form.targetType })
      setForm(INITIAL_FORM)
    } catch (err) {
      setError(err.message || 'Submission failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submittedInfo) {
    return (
      <section className="py-12 bg-gradient-to-b from-emerald-50/50 via-white to-gray-50 min-h-screen">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-3xl border border-emerald-200 shadow-xl p-8 text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h2 className="text-2xl font-extrabold text-gray-900 font-hindi">
              आपका लेख सफलतापूर्वक सबमिट हो गया है!
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed font-hindi">
              <strong>"{submittedInfo.title}"</strong> को संपादकीय जांच (Editorial Verification) के लिए भेज दिया गया है।{' '}
              {submittedInfo.emailSent
                ? `Dr. Rajesh Pathak (${EMAIL}) को ईमेल नोटिफिकेशन भेज दिया गया है।`
                : 'यह लेख Admin Verification Queue में सुरक्षित सेव हो गया है।'}
              {' '}संपादक द्वारा वेरिफाई और अप्रूव करते ही यह वेबसाइट पर लाइव प्रकाशित हो जाएगा।
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                onClick={() => setSubmittedInfo(null)}
                className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold shadow transition"
              >
                एक और लेख भेजें (Submit Another)
              </button>
              <button
                onClick={() => setActiveTab && setActiveTab(submittedInfo.targetType === 'journal' ? 'journal' : 'blogs')}
                className="px-5 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-sm font-bold transition"
              >
                वापस जाएं
              </button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-8 sm:py-12 bg-gradient-to-b from-emerald-50/40 via-white to-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="bg-gradient-to-r from-emerald-900 to-primary-950 rounded-3xl text-white p-6 sm:p-8 shadow-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-amber-950 text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Author &amp; Contributor Desk</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-hindi">
            अपना लेख या रिसर्च पेपर सबमिट करें (Submit Blog / e-Journal Paper)
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100 mt-2 font-hindi leading-relaxed">
            होम्योपैथिक चिकित्सक, शोधार्थी और स्वास्थ्य लेखक अपने लेख यहाँ भेज सकते हैं। सबमिट करने पर संपादक ({EMAIL}) को ईमेल प्राप्त होता है और वेरिफाई व एडिट करने के बाद लेख वेबसाइट पर प्रकाशित किया जाता है।
          </p>
        </div>

        {!isFirebaseConfigured && (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 text-xs sm:text-sm flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
            <div>
              <strong>Firebase Setup Pending:</strong> Database configuration अभी जोड़ी जा रही है। कॉन्फ़िगर होते ही यह फॉर्म लाइव सेव और ईमेल अलर्ट भेजने लगेगा।
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-gray-200 shadow-lg p-6 sm:p-8 space-y-6">
          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-medium flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Target Section Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
              1. प्रकाशन श्रेणी चुनें (Select Publication Section) *
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  id: 'blog',
                  title: 'Health Blogs (स्वास्थ्य संदेश)',
                  desc: 'जन-जागरूकता स्वास्थ्य लेख (हिंदी / इंग्लिश)',
                  icon: BookOpen,
                },
                {
                  id: 'journal',
                  title: 'Research Journal of Homoeopathy',
                  desc: 'मासिक ई-जर्नल रिसर्च पेपर / केस स्टडी',
                  icon: FileText,
                },
              ].map((opt) => {
                const Icon = opt.icon
                const active = form.targetType === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, targetType: opt.id }))}
                    className={`p-4 rounded-2xl border text-left transition flex items-start gap-3 ${
                      active
                        ? 'bg-emerald-50 border-emerald-600 ring-2 ring-emerald-500/30'
                        : 'bg-gray-50 border-gray-200 hover:border-emerald-300'
                    }`}
                  >
                    <Icon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${active ? 'text-emerald-700' : 'text-gray-500'}`} />
                    <div>
                      <div className="font-bold text-sm text-gray-900">{opt.title}</div>
                      <div className="text-xs text-gray-600 mt-0.5 font-hindi">{opt.desc}</div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Author Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-gray-100">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                लेखक का पूरा नाम (Author Name) *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={form.authorName}
                  onChange={handleChange('authorName')}
                  placeholder="e.g. Dr. Anjali Verma"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                योग्यता / पद (Qualification / Clinic)
              </label>
              <input
                type="text"
                value={form.authorQualification}
                onChange={handleChange('authorQualification')}
                placeholder="e.g. MD (Hom.), Consultant Surat"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                ईमेल (Email Address) *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={form.authorEmail}
                  onChange={handleChange('authorEmail')}
                  placeholder="doctor@example.com"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                मोबाइल / WhatsApp नंबर (Optional)
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="tel"
                  value={form.authorPhone}
                  onChange={handleChange('authorPhone')}
                  placeholder="+91 98XXXXXX00"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Article Fields */}
          <div className="space-y-4 pt-2 border-t border-gray-100">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  लेख / रिसर्च पेपर का शीर्षक (Article Title) *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={handleChange('title')}
                  placeholder="Title in Hindi or English..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  श्रेणी (Category)
                </label>
                <input
                  type="text"
                  value={form.category}
                  onChange={handleChange('category')}
                  placeholder="e.g. Organon / Metabolic Health"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                मुख्य संदेश / कोट (Key Highlight Quote — Optional)
              </label>
              <input
                type="text"
                value={form.exactQuote}
                onChange={handleChange('exactQuote')}
                placeholder="One memorable clinical takeaway quote..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                सारांश / Abstract (2–4 लाइनों में) *
              </label>
              <textarea
                rows={3}
                required
                value={form.summary}
                onChange={handleChange('summary')}
                placeholder="Short summary or abstract of your blog / paper..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                संपूर्ण लेख (Full Article / Research Manuscript Text) *
              </label>
              <textarea
                rows={8}
                required
                value={form.bodyText}
                onChange={handleChange('bodyText')}
                placeholder="Write paragraphs separated by blank lines..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm leading-relaxed focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
              />
            </div>

            {/* Cover Image Upload or URL */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center p-4 rounded-2xl bg-gray-50 border border-gray-200">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  कवर फोटो अपलोड करें (Cover Image — Optional)
                </label>
                <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-300 text-xs font-bold cursor-pointer transition shadow-sm">
                  <Upload className="w-4 h-4" />
                  <span>{uploadingImg ? 'Processing...' : 'Choose Photo (Auto-Optimized)'}</span>
                  <input type="file" accept="image/*" onChange={handleImageFile} className="hidden" />
                </label>
                <p className="text-[11px] text-gray-500 mt-1.5">
                  या सीधे Image URL भी पेस्ट कर सकते हैं (Optional).
                </p>
              </div>
              <div>
                <input
                  type="url"
                  value={form.imageUrl.startsWith('data:') ? '' : form.imageUrl}
                  onChange={handleChange('imageUrl')}
                  placeholder="https://... (optional image link)"
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white focus:ring-2 focus:ring-emerald-500 outline-none"
                />
                {form.imageUrl && (
                  <img
                    src={form.imageUrl}
                    alt="Preview"
                    className="mt-2 h-20 w-full object-cover rounded-xl border border-emerald-200"
                  />
                )}
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setActiveTab && setActiveTab('blogs')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-4 h-4" /> वापस जाएं
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white font-bold text-sm shadow-lg flex items-center gap-2 transition"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? 'सबमिट हो रहा है...' : 'Verification के लिए सबमिट करें'}</span>
            </button>
          </div>
        </form>

        <div className="text-center text-xs text-gray-500 flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Every submission is reviewed by Dr. Rajesh Pathak before publishing live.</span>
        </div>
      </div>
    </section>
  )
}
