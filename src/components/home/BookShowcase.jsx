import { useState } from 'react'
import {
  BookOpen,
  Sparkles,
  Phone,
  Box,
  Image as ImageIcon,
  Check,
  Share2,
  ExternalLink
} from 'lucide-react'
import WhatsAppIcon from '../ui/WhatsAppIcon'
import Book3DViewer from './Book3DViewer'
import {
  SITE_URL,
  BOOK_PAGE_PATH,
  BOOK_PRICE,
  BOOK_DELIVERY,
  BOOK_WHATSAPP_URL,
  PHONE_PRIMARY,
  PHONE_PRIMARY_DISPLAY
} from '../../utils/constants'

export default function BookShowcase({ isStandalone = false, onOpenStandalone }) {
  const [viewMode, setViewMode] = useState('mockup')
  const [copiedKey, setCopiedKey] = useState('')

  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : SITE_URL
  const directPanelUrl = `${origin}${BOOK_PAGE_PATH}`
  const shareStatusText = `Homoeopathic Rx on Single Symptom (Vol. 1 Paperback) by Dr. Rajesh Pathak MD — Preview & Order Direct: ${directPanelUrl}`
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(shareStatusText)}`

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'Homoeopathic Rx On Single Symptom (Vol. 1)',
          text: 'Homoeopathic Rx on Single Symptom (Vol. 1 Paperback) by Dr. Rajesh Pathak MD',
          url: directPanelUrl,
        })
        return
      } catch {
        // User dismissed or share unavailable — fallback to copy
      }
    }
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(directPanelUrl)
      }
      setCopiedKey('shared')
      setTimeout(() => setCopiedKey(''), 2000)
    } catch {
      window.open(whatsappShareUrl, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <section
      id="books"
      className={`${isStandalone ? 'py-10 sm:py-14' : 'py-10 sm:py-14'} bg-gradient-to-b from-emerald-950 via-[#062B22] to-gray-950 text-white border-b border-emerald-900/60`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading — "Book Shelf" (All in English as requested) */}
        <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-9 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-extrabold bg-amber-400/15 text-amber-300 border border-amber-400/45 tracking-widest uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Book Shelf • Paperback Edition</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Homoeopathic Rx On Single Symptom
          </h2>

          <p className="text-sm sm:text-base text-emerald-200 font-medium">
            Vol. 1 • Based on Organon Aphorism §153 — Clinical Reference of 243 Classical Remedies by Dr. Rajesh Pathak MD
          </p>
        </div>

        {/* Main Showcase Card */}
        <div className="bg-[#072c23]/95 rounded-3xl p-3.5 sm:p-6 border border-amber-400/35 shadow-2xl">

          {/* Interactive View Switcher + Open Separate Panel CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-4 sm:mb-5">
            <div
              role="tablist"
              aria-label="Book display mode"
              className="inline-flex items-center p-1 rounded-2xl bg-[#041813]/90 border border-emerald-800/80 shadow-inner"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'mockup'}
                onClick={() => setViewMode('mockup')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                  viewMode === 'mockup'
                    ? 'bg-amber-400 text-emerald-950 shadow-md'
                    : 'text-emerald-200 hover:text-white'
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                <span>Paperback Showcase</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={viewMode === '3d'}
                onClick={() => setViewMode('3d')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                  viewMode === '3d'
                    ? 'bg-amber-400 text-emerald-950 shadow-md'
                    : 'text-emerald-200 hover:text-white'
                }`}
              >
                <Box className="w-4 h-4" />
                <span>3D 360° View</span>
              </button>
            </div>

            {!isStandalone && onOpenStandalone && (
              <button
                type="button"
                onClick={onOpenStandalone}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 text-amber-300 border border-amber-400/30 transition cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open Book Shelf Panel (/book)</span>
              </button>
            )}
          </div>

          {/* Visual Display Area */}
          {viewMode === '3d' ? (
            <Book3DViewer />
          ) : (
            <div className="rounded-2xl overflow-hidden border-2 border-amber-400/60 shadow-2xl bg-[#d6c29d]">
              <picture className="block w-full">
                {/* Desktop & Tablet Landscape (16:9 widescreen studio banner) */}
                <source
                  media="(min-width: 768px)"
                  type="image/webp"
                  srcSet="/images/books/book-mockup-desktop.webp 1200w, /images/books/book-mockup-desktop-lg.webp 1600w"
                  sizes="(min-width: 1152px) 1100px, 95vw"
                />
                <source
                  media="(min-width: 768px)"
                  type="image/jpeg"
                  srcSet="/images/books/book-mockup-desktop.jpg 1200w, /images/books/book-mockup-desktop-lg.jpg 1600w"
                  sizes="(min-width: 1152px) 1100px, 95vw"
                />
                {/* Phone Portrait (3:4 studio launch card) */}
                <source
                  media="(max-width: 767px)"
                  type="image/webp"
                  srcSet="/images/books/book-mockup-mobile-sm.webp 600w, /images/books/book-mockup-mobile.webp 900w"
                  sizes="94vw"
                />
                <img
                  src="/images/books/book-mockup-mobile.jpg"
                  alt="Dr. Rajesh Pathak Publications — Homoeopathy Rx On Single Symptom Paperback Edition Studio Showcase"
                  loading="eager"
                  fetchpriority="high"
                  decoding="async"
                  className="w-full h-auto block object-cover"
                />
              </picture>
            </div>
          )}

          {/* Direct Purchase via WhatsApp Bar */}
          <div className="mt-5 sm:mt-6 flex flex-col xl:flex-row items-center justify-between gap-4 sm:gap-5 px-2 sm:px-3 pt-4 border-t border-white/10">
            <div className="text-center xl:text-left flex-1 min-w-0">
              <div className="flex flex-wrap items-center justify-center xl:justify-start gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 uppercase tracking-wider whitespace-nowrap">
                  <BookOpen className="w-4 h-4 flex-shrink-0" />
                  Direct Paperback Order • Author Desk
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-extrabold bg-emerald-500/20 text-emerald-200 border border-emerald-400/40 whitespace-nowrap">
                  {BOOK_PRICE} • {BOOK_DELIVERY}
                </span>
              </div>
              <p className="text-sm sm:text-base text-gray-100 font-semibold mt-1.5">
                Printed Paperback Edition — {BOOK_PRICE} with {BOOK_DELIVERY} (All India)
              </p>
              <p className="text-xs text-emerald-300/90 mt-0.5">
                Tap WhatsApp to confirm your delivery address directly with Dr. Rajesh Pathak Publications.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full xl:w-auto flex-shrink-0">
              <a
                href={BOOK_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-extrabold text-sm sm:text-base rounded-2xl shadow-xl shadow-[#25D366]/30 border-2 border-white/25 transition-all hover:scale-105 active:scale-95 whitespace-nowrap"
              >
                <WhatsAppIcon className="w-6 h-6 flex-shrink-0" />
                <span>Order Paperback on WhatsApp — {BOOK_PRICE}</span>
              </a>

              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <a
                  href={`tel:${PHONE_PRIMARY}`}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm rounded-2xl border border-white/20 transition whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-emerald-300" />
                  <span>{PHONE_PRIMARY_DISPLAY}</span>
                </a>

                <button
                  type="button"
                  onClick={handleShare}
                  title="Share Book Shelf link"
                  aria-label="Share Book Shelf link"
                  className="inline-flex items-center justify-center gap-1.5 p-3.5 bg-white/10 hover:bg-amber-400/20 text-amber-300 rounded-2xl border border-white/20 hover:border-amber-400/40 transition cursor-pointer"
                >
                  {copiedKey === 'shared' ? (
                    <Check className="w-4 h-4 text-emerald-300" />
                  ) : (
                    <Share2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
