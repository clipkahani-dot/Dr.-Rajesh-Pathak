import { useState, useEffect, lazy, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Home, Sparkles } from 'lucide-react'

import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import WhatsAppFloat from './components/layout/WhatsAppFloat'

import HomeDashboard from './components/home/HomeDashboard'
import { blogs } from './data/blogs'

// Code-split other tabs on demand for instant mobile load speed
const AboutDoctor = lazy(() => import('./components/home/AboutDoctor'))
const Specializations = lazy(() => import('./components/home/Specializations'))
const HowItWorks = lazy(() => import('./components/home/HowItWorks'))
const DoctorTeam = lazy(() => import('./components/home/DoctorTeam'))
const ClinicTimings = lazy(() => import('./components/home/ClinicTimings'))
const GallerySection = lazy(() => import('./components/home/GallerySection'))
const WhyChooseUs = lazy(() => import('./components/home/WhyChooseUs'))
const PatientReviews = lazy(() => import('./components/home/PatientReviews'))
const FAQ = lazy(() => import('./components/home/FAQ'))
const ContactSection = lazy(() => import('./components/home/ContactSection'))
const PrivacyPolicy = lazy(() => import('./components/home/PrivacyPolicy'))
const BlogSection = lazy(() => import('./components/home/BlogSection'))
const BookShowcase = lazy(() => import('./components/home/BookShowcase'))
const JournalSection = lazy(() => import('./components/home/JournalSection'))
const SubmitArticleSection = lazy(() => import('./components/home/SubmitArticleSection'))
const AdminPanelSection = lazy(() => import('./components/home/AdminPanelSection'))


const DEFAULT_PAGE_TITLE = 'Dr. Rajesh Pathak MD | Classical Homeopath in Surat'
const BOOK_PAGE_TITLE = 'Homoeopathic Rx On Single Symptom (Vol. 1) | Dr. Rajesh Pathak MD'
const JOURNAL_PAGE_TITLE = 'Research Journal of Homoeopathy (RJH) — Monthly e-Journal | Dr. Rajesh Pathak MD'

const TAB_TO_PATH = {
  home: '/',
  about: '/about',
  books: '/book',
  journal: '/journal',
  services: '/services',
  process: '/process',
  team: '/team',
  gallery: '/gallery',
  reviews: '/reviews',
  contact: '/contact',
  blogs: '/blogs',
  submit: '/submit',
  admin: '/admin',
  privacy: '/privacy',
}

function getRawSlugFromLocation() {
  if (typeof window === 'undefined') return null
  const rawPath = window.location.pathname.replace(/\/+$/, '') || '/'
  if (rawPath.toLowerCase().startsWith('/blogs/')) {
    return rawPath.slice('/blogs/'.length).trim() || null
  }
  const params = new URLSearchParams(window.location.search)
  return (params.get('blog') || '').trim() || null
}

function getBlogSlugFromLocation(extraBlogs = []) {
  const raw = getRawSlugFromLocation()
  if (!raw) return null
  const combined = [...extraBlogs, ...blogs]
  return combined.find((b) => b.slug === raw)?.slug || raw
}

function getTabFromLocation() {
  if (typeof window === 'undefined') return 'home'
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase() || '/'
  const params = new URLSearchParams(window.location.search)
  const queryTab = (params.get('tab') || params.get('page') || '').toLowerCase()
  const hash = window.location.hash.replace(/^#/, '').toLowerCase()

  if (path === '/book' || path === '/books' || params.has('book') || queryTab === 'book' || queryTab === 'books' || hash === 'book' || hash === 'books') {
    return 'books'
  }
  if (path === '/journal' || path === '/e-journal' || path.startsWith('/journal/') || queryTab === 'journal') {
    return 'journal'
  }
  if (path === '/submit' || path === '/submit-article' || queryTab === 'submit') {
    return 'submit'
  }
  if (path === '/admin' || queryTab === 'admin') {
    return 'admin'
  }
  if (path === '/blogs' || path.startsWith('/blogs/') || params.has('blog')) {
    return 'blogs'
  }
  const matched = Object.entries(TAB_TO_PATH).find(([, route]) => route === path)
  if (matched) return matched[0]
  if (queryTab && TAB_TO_PATH[queryTab]) return queryTab
  return 'home'
}

function App() {
  const [activeTab, setActiveTabState] = useState(getTabFromLocation)
  const [selectedBlogSlug, setSelectedBlogSlug] = useState(() => getBlogSlugFromLocation() || blogs[0]?.slug || '')
  const [isDirectBlogArticle, setIsDirectBlogArticle] = useState(() => Boolean(getRawSlugFromLocation()))
  const [liveArticles, setLiveArticles] = useState([])

  useEffect(() => {
    let cancelled = false
    import('./services/articlesService').then(({ fetchPublishedArticles }) => {
      fetchPublishedArticles().then((items) => {
        if (!cancelled && items.length > 0) setLiveArticles(items)
      })
    })
    return () => { cancelled = true }
  }, [])

  const liveBlogs = liveArticles.filter((a) => a.targetType !== 'journal')
  const liveJournalArticles = liveArticles.filter((a) => a.targetType === 'journal')
  const allBlogs = [...liveBlogs, ...blogs]

  const setActiveTab = (nextTab, blogSlug = null) => {
    const resolved = TAB_TO_PATH[nextTab] ? nextTab : 'home'
    setActiveTabState(resolved)
    if (resolved === 'blogs') {
      const targetSlug = blogSlug || blogs[0]?.slug || ''
      setSelectedBlogSlug(targetSlug)
      setIsDirectBlogArticle(Boolean(blogSlug))
      if (typeof window !== 'undefined') {
        const targetPath = blogSlug ? `/blogs/${targetSlug}` : '/blogs'
        if (window.location.pathname !== targetPath || window.location.search || window.location.hash) {
          window.history.pushState({ tab: 'blogs', slug: targetSlug }, '', targetPath)
        }
      }
      return
    }
    setIsDirectBlogArticle(false)
    if (typeof window !== 'undefined') {
      const targetPath = TAB_TO_PATH[resolved] || '/'
      if (window.location.pathname !== targetPath || window.location.search || window.location.hash) {
        window.history.pushState({ tab: resolved }, '', targetPath)
      }
    }
  }

  // Sync browser back/forward buttons
  useEffect(() => {
    const onPopState = () => {
      const nextTab = getTabFromLocation()
      const nextSlug = getBlogSlugFromLocation()
      setActiveTabState(nextTab)
      setSelectedBlogSlug(nextSlug || blogs[0]?.slug || '')
      setIsDirectBlogArticle(Boolean(nextSlug))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  // Smooth scroll to top & sync document title + canonical URL when tab or blog changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    const activeBlog = allBlogs.find((b) => b.slug === selectedBlogSlug) || allBlogs[0]
    if (activeTab === 'books') {
      document.title = BOOK_PAGE_TITLE
    } else if (activeTab === 'journal') {
      document.title = JOURNAL_PAGE_TITLE
    } else if (activeTab === 'submit') {
      document.title = 'Submit Blog / Research Paper | Dr. Rajesh Pathak MD'
    } else if (activeTab === 'admin') {
      document.title = 'Editor Verification Desk | Dr. Rajesh Pathak MD'
    } else if (activeTab === 'blogs' && activeBlog) {
      document.title = `${activeBlog.titleHi} | Dr. Rajesh Pathak MD`
    } else {
      document.title = DEFAULT_PAGE_TITLE
    }
    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) {
      if (activeTab === 'books') {
        canonical.setAttribute('href', 'https://drrajeshpathak.com/book')
      } else if (activeTab === 'journal') {
        canonical.setAttribute('href', 'https://drrajeshpathak.com/journal')
      } else if (activeTab === 'blogs' && isDirectBlogArticle && activeBlog) {
        canonical.setAttribute('href', `https://drrajeshpathak.com/blogs/${activeBlog.slug}`)
      } else if (activeTab === 'blogs') {
        canonical.setAttribute('href', 'https://drrajeshpathak.com/blogs')
      } else {
        canonical.setAttribute('href', 'https://drrajeshpathak.com/')
      }
    }
  }, [activeTab, selectedBlogSlug, isDirectBlogArticle, liveArticles.length])

  const tabTitles = {
    home: { hi: 'मुख्य मरीज पैनल (Home Panel)', en: 'Patient Dashboard' },
    about: { hi: 'डॉ. राजेश पाठक परिचय, अस्पताल एवं योग्यता', en: 'About Us • Doctor Profile & Clinic' },
    books: { hi: 'Book Shelf • Homoeopathic Rx on Single Symptom (Vol. 1)', en: 'Paperback Edition • ₹799 with Free Delivery • 3D View & Direct WhatsApp Order' },
    journal: { hi: 'Research Journal of Homoeopathy', en: 'Monthly e-Journal • Clinical Research, Organon Studies & Case Monographs' },
    services: { hi: 'सभी 20 बीमारियों का संपूर्ण विवरण', en: 'Our Services • All 20 Medical Specializations' },
    process: { hi: 'ऑनलाइन परामर्श एवं प्रिस्क्रिप्शन प्रक्रिया', en: 'Consultation Process • 3 Simple Steps' },
    team: { hi: '10+ विशेषज्ञ डॉक्टरों की समर्पित टीम', en: 'Medical Team & Academic Faculty' },
    gallery: { hi: 'फोटो, प्रमाण पत्र एवं सम्मान गैलरी', en: 'Certificates & Clinical Gallery' },
    reviews: { hi: 'मरीजों की संतुष्टि एवं 4.9★ Google समीक्षाएं', en: 'Patient Reviews & Experiences (4.9★)' },

    contact: { hi: 'सीधा संपर्क, क्लिनिक पता एवं अपॉइंटमेंट', en: 'Contact Us • Clinic Locations & Map' },
    blogs: { hi: 'Health Blogs (स्वास्थ्य संदेश)', en: 'Medical Articles & Health Insights • Direct Blog Portal' },
    submit: { hi: 'Author & Contributor Desk', en: 'Submit Health Blog or Research Paper for Editorial Verification' },
    admin: { hi: 'Editor Admin Panel', en: 'Verify, Edit & Publish Author Articles Live' },
    privacy: { hi: 'गोपनीयता नीति एवं मरीज डेटा सुरक्षा', en: 'Privacy Policy & Terms of Service' },
  }


  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans selection:bg-emerald-500 selection:text-white flex flex-col justify-between">
      
      {/* Top Sticky Navigation Bar with active tab highlighter */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Tab Panel Area with Safe Top Padding */}
      <main className="flex-grow pt-32 sm:pt-36 lg:pt-32">

        
        {/* Dedicated Tab Header Banner (when not on home tab) */}
        {activeTab !== 'home' && (
          <div className="bg-gradient-to-r from-emerald-900 to-primary-950 text-white py-8 border-b border-emerald-800/80 shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <button
                  onClick={() => setActiveTab('home')}
                  className="inline-flex items-center gap-1.5 text-xs text-emerald-300 hover:text-white mb-2 font-hindi transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> मुख्य पैनल पर वापस जाएं (Back to Home)
                </button>
                <h1 className="text-2xl sm:text-3xl font-bold font-hindi">
                  {tabTitles[activeTab]?.hi}
                </h1>
                <p className="text-xs text-emerald-200 mt-0.5">
                  {tabTitles[activeTab]?.en}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('home')}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl border border-white/20 flex items-center gap-1.5 transition font-hindi"
                >
                  <Home className="w-4 h-4" /> मुख्य पैनल (Home)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* View Switcher with Smooth Animation */}
        <Suspense fallback={<div className="min-h-[300px] flex items-center justify-center text-emerald-700 font-hindi text-sm">लोड हो रहा है...</div>}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              {/* 1. HOME TAB (The Main Patient Panel) */}
              {activeTab === 'home' && (
                <HomeDashboard setActiveTab={setActiveTab} latestBlog={allBlogs[0]} />
              )}

              {/* 2. ABOUT TAB */}
              {activeTab === 'about' && (
                <AboutDoctor />
              )}

              {/* 3. SERVICES TAB (All 20 Diseases with Filters) */}
              {activeTab === 'services' && (
                <Specializations />
              )}

              {/* 4. PROCESS TAB */}
              {activeTab === 'process' && (
                <>
                  <HowItWorks />
                  <WhyChooseUs />
                </>
              )}

              {/* 5. TEAM TAB */}
              {activeTab === 'team' && (
                <DoctorTeam />
              )}

              {/* 6. GALLERY TAB */}
              {activeTab === 'gallery' && (
                <GallerySection />
              )}

              {/* 7. REVIEWS TAB */}
              {activeTab === 'reviews' && (
                <PatientReviews />
              )}

              {/* 8. CONTACT TAB */}
              {activeTab === 'contact' && (
                <>
                  <ContactSection />
                  <ClinicTimings />
                </>
              )}

              {/* 9. BLOGS TAB */}
              {activeTab === 'blogs' && (
                <BlogSection
                  setActiveTab={setActiveTab}
                  selectedSlug={selectedBlogSlug}
                  onSelectSlug={(slug) => setActiveTab('blogs', slug)}
                  isDirectArticle={isDirectBlogArticle}
                  liveBlogs={liveBlogs}
                />
              )}

              {/* 10. BOOK TAB */}
              {activeTab === 'books' && (
                <BookShowcase isStandalone />
              )}

              {/* 11. RESEARCH JOURNAL TAB */}
              {activeTab === 'journal' && (
                <JournalSection
                  setActiveTab={setActiveTab}
                  liveJournalArticles={liveJournalArticles}
                />
              )}

              {/* 12. AUTHOR SUBMIT ARTICLE TAB */}
              {activeTab === 'submit' && (
                <SubmitArticleSection setActiveTab={setActiveTab} />
              )}

              {/* 13. EDITOR ADMIN PANEL TAB */}
              {activeTab === 'admin' && (
                <AdminPanelSection setActiveTab={setActiveTab} />
              )}

              {/* 14. PRIVACY POLICY TAB */}
              {activeTab === 'privacy' && (
                <PrivacyPolicy setActiveTab={setActiveTab} />
              )}
            </motion.div>
          </AnimatePresence>
        </Suspense>


      </main>

      {/* Footer (with clickable tab triggers) */}
      <Footer setActiveTab={setActiveTab} />

      {/* Floating WhatsApp CTA */}
      <WhatsAppFloat />

    </div>
  )
}

export default App
