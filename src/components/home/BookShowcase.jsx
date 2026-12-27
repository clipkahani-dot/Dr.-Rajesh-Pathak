import { useState } from 'react'
import {
  BookOpen,
  Sparkles,
  Phone,
  Box,
  Image as ImageIcon,
  Check,
  Share2,
  ExternalLink,
  ShieldCheck,
  FileText,
  Layers,
  CheckCircle2,
  Truck,
  Award,
  ShoppingBag,
} from 'lucide-react'
import WhatsAppIcon from '../ui/WhatsAppIcon'
import Book3DViewer from './Book3DViewer'
import { BOOKS, BUNDLE_WHATSAPP_URL } from '../../data/books'
import {
  SITE_URL,
  BOOK_PAGE_PATH,
  PHONE_PRIMARY,
  PHONE_PRIMARY_DISPLAY,
} from '../../utils/constants'

export default function BookShowcase({ isStandalone = false, onOpenStandalone }) {
  const [selectedBookId, setSelectedBookId] = useState(BOOKS[0].id)
  const [viewMode, setViewMode] = useState('mockup')
  const [copiedKey, setCopiedKey] = useState('')

  const activeBook = BOOKS.find((b) => b.id === selectedBookId) || BOOKS[0]

  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : SITE_URL
  const directPanelUrl = `${origin}${BOOK_PAGE_PATH}`
  const shareStatusText = `${activeBook.title} (${activeBook.vol} Paperback • ${activeBook.price}) by Dr. Rajesh Pathak MD — Preview & Order Direct: ${directPanelUrl}`
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(shareStatusText)}`

  const handleSelectBook = (bookId, nextView) => {
    setSelectedBookId(bookId)
    if (nextView) setViewMode(nextView)
    if (typeof document !== 'undefined') {
      document.getElementById('book-featured-stage')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${activeBook.title} (${activeBook.vol})`,
          text: shareStatusText,
          url: directPanelUrl,
        })
        return
      } catch {
        // Fallback to copy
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
      className="py-12 sm:py-16 bg-gradient-to-b from-[#FAF7F2] via-[#F4EEE3] to-[#EBE2D3] text-[#1C1917] border-b border-[#DFD2BA]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Premium Bookstore Heading */}
        <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-9 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-extrabold bg-[#1C1917] text-[#F5D27A] tracking-widest uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#F5D27A]" />
            <span>Official Book Store • 3 Published Volumes</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1C1917]" style={{ fontFamily: 'Georgia, Cambria, "Times New Roman", serif' }}>
            Clinical Desk Reference Series
          </h2>

          <p className="text-sm sm:text-base text-[#57534E] font-medium">
            Authored by Dr. Rajesh Pathak, M.D. (Homoeopath) — Official ISBN Printed Editions
          </p>

          {/* Compact Storefront Trust Pills */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 pt-1 text-xs font-semibold text-[#44403C]">
            <span className="inline-flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-[#A16207]" />
              Govt. RRRNA ISBN Certified
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-[#A16207]" />
              Free All-India Delivery
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShoppingBag className="w-3.5 h-3.5 text-[#A16207]" />
              Direct Author Desk Order
            </span>
          </div>
        </div>

        {/* 3-Volume Bookstore Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-6">
          {BOOKS.map((book) => {
            const isSelected = book.id === activeBook.id
            return (
              <button
                key={book.id}
                type="button"
                onClick={() => handleSelectBook(book.id)}
                className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer border flex items-center gap-2.5 ${
                  isSelected
                    ? 'bg-[#1C1917] text-white border-[#1C1917] shadow-lg shadow-stone-900/20 scale-[1.02]'
                    : 'bg-white hover:bg-[#FAF6EF] text-[#292524] border-[#DDD1BC] shadow-sm'
                }`}
              >
                <BookOpen className={`w-4 h-4 flex-shrink-0 ${isSelected ? 'text-[#F5D27A]' : 'text-[#A16207]'}`} />
                <span>{book.shortLabel}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold ${
                    isSelected ? 'bg-[#F5D27A] text-[#1C1917]' : 'bg-[#F4ECE0] text-[#92400E]'
                  }`}
                >
                  {book.price}
                </span>
              </button>
            )
          })}
        </div>

        {/* Featured Editorial Gallery Card */}
        <div
          id="book-featured-stage"
          className="bg-white rounded-3xl p-4 sm:p-7 border border-[#DFD2BA] shadow-[0_22px_60px_-24px_rgba(28,25,23,0.22)]"
        >
          {/* Active Book Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-[#ECE3D3]">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#1C1917] text-[#F5D27A]">
                  {activeBook.vol}
                </span>
                <span className="text-[11px] font-bold text-[#92400E] tracking-wide bg-[#FEF3C7] px-2.5 py-0.5 rounded-full border border-[#FDE68A]">
                  ISBN {activeBook.isbn}
                </span>
                <span className="text-xs font-semibold text-[#57534E]">
                  • {activeBook.pages}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#1C1917] leading-tight" style={{ fontFamily: 'Georgia, Cambria, "Times New Roman", serif' }}>
                {activeBook.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#57534E] mt-1">
                {activeBook.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-3 flex-shrink-0">
              <div className="text-left sm:text-right">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#78716C]">Print Edition MRP</div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#1C1917] leading-none mt-0.5">
                  {activeBook.price}
                </div>
              </div>

              {!isStandalone && onOpenStandalone && (
                <button
                  type="button"
                  onClick={onOpenStandalone}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#F6F1E6] hover:bg-[#ECE3D3] text-[#1C1917] border border-[#DDD1BC] transition cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#A16207]" />
                  <span>Full Store</span>
                </button>
              )}
            </div>
          </div>

          {/* Interactive View Switcher */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start mb-4 sm:mb-5">
            <div
              role="tablist"
              aria-label="Book display mode"
              className="inline-flex flex-wrap items-center justify-center p-1 rounded-2xl bg-[#F4EEE3] border border-[#DFD2BA] gap-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'mockup'}
                onClick={() => setViewMode('mockup')}
                className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                  viewMode === 'mockup'
                    ? 'bg-[#1C1917] text-[#F5D27A] shadow-sm'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                <span>Paperback Showcase</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'covers'}
                onClick={() => setViewMode('covers')}
                className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                  viewMode === 'covers'
                    ? 'bg-[#1C1917] text-[#F5D27A] shadow-sm'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Front &amp; Back Covers</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={viewMode === '3d'}
                onClick={() => setViewMode('3d')}
                className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                  viewMode === '3d'
                    ? 'bg-[#1C1917] text-[#F5D27A] shadow-sm'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                <Box className="w-4 h-4" />
                <span>3D 360° View</span>
              </button>
            </div>
          </div>

          {/* Visual Display Area */}
          {viewMode === '3d' ? (
            <Book3DViewer book={activeBook} />
          ) : viewMode === 'mockup' ? (
            <div className="rounded-2xl overflow-hidden border border-[#DFD2BA] shadow-lg bg-[#e6dcc9]">
              <picture className="block w-full">
                <source
                  media="(min-width: 768px)"
                  type="image/webp"
                  srcSet={`${activeBook.mockupDesktopWebp} 1200w, ${activeBook.mockupDesktopLgWebp} 1600w`}
                  sizes="(min-width: 1152px) 1100px, 95vw"
                />
                <source
                  media="(min-width: 768px)"
                  type="image/jpeg"
                  srcSet={`${activeBook.mockupDesktopJpg} 1200w, ${activeBook.mockupDesktopLgJpg} 1600w`}
                  sizes="(min-width: 1152px) 1100px, 95vw"
                />
                <source
                  media="(max-width: 767px)"
                  type="image/webp"
                  srcSet={`${activeBook.mockupMobileSmWebp} 600w, ${activeBook.mockupMobileWebp} 900w`}
                  sizes="94vw"
                />
                <img
                  src={activeBook.mockupMobileJpg}
                  alt={`Dr. Rajesh Pathak Publications — ${activeBook.title} ${activeBook.vol} Paperback Edition Studio Showcase`}
                  loading="eager"
                  fetchpriority="high"
                  decoding="async"
                  className="w-full h-auto block object-cover"
                />
              </picture>
            </div>
          ) : (
            <div className="rounded-2xl overflow-hidden border border-[#DFD2BA] bg-gradient-to-br from-[#F7F2E8] via-[#F2EADF] to-[#EAE0D0] p-4 sm:p-7">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7 items-stretch max-w-4xl mx-auto">
                <div className="flex flex-col items-center gap-2.5">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#78350F]">
                    Front Cover
                  </span>
                  <div className="w-full max-w-[340px] aspect-[1/1.414] rounded-xl overflow-hidden shadow-2xl border border-[#DFD2BA] bg-[#1C1917] flex items-center justify-center p-1.5">
                    <picture className="w-full h-full flex items-center justify-center">
                      <source srcSet={activeBook.frontWebp} type="image/webp" />
                      <img
                        src={activeBook.frontJpg}
                        alt={`${activeBook.title} ${activeBook.vol} — Front Cover`}
                        className="w-full h-full object-contain block"
                      />
                    </picture>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-2.5">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#78350F]">
                    Back Cover • ISBN &amp; MRP
                  </span>
                  <div className="w-full max-w-[340px] aspect-[1/1.414] rounded-xl overflow-hidden shadow-2xl border border-[#DFD2BA] bg-[#1C1917] flex items-center justify-center p-1.5">
                    <picture className="w-full h-full flex items-center justify-center">
                      <source srcSet={activeBook.backWebp} type="image/webp" />
                      <img
                        src={activeBook.backJpg}
                        alt={`${activeBook.title} ${activeBook.vol} — Back Cover with ISBN ${activeBook.isbn}`}
                        className="w-full h-full object-contain block"
                      />
                    </picture>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Key Highlights Strip */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {activeBook.highlights.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 bg-[#FAF7F2] border border-[#E7DCC8] rounded-xl px-3.5 py-2.5 text-xs text-[#292524] font-medium"
              >
                <CheckCircle2 className="w-4 h-4 text-[#B45309] flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* High-Converting Direct Purchase Bar */}
          <div className="mt-5 sm:mt-6 flex flex-col xl:flex-row items-center justify-between gap-4 sm:gap-5 px-4 sm:px-5 py-4 rounded-2xl bg-[#1C1917] text-white shadow-xl">
            <div className="text-center xl:text-left flex-1 min-w-0">
              <div className="flex flex-wrap items-center justify-center xl:justify-start gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F5D27A] uppercase tracking-wider whitespace-nowrap">
                  <ShoppingBag className="w-4 h-4 flex-shrink-0" />
                  Direct Paperback Order • Author Desk
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-extrabold bg-[#F5D27A] text-[#1C1917] whitespace-nowrap">
                  {activeBook.price} • {activeBook.delivery}
                </span>
              </div>
              <p className="text-sm sm:text-base text-white font-semibold mt-1.5">
                {activeBook.title} ({activeBook.vol}) — Printed Paperback Edition (All India)
              </p>
              <p className="text-xs text-stone-300 mt-0.5">
                Special institutional discount available for colleges, clinics &amp; bulk orders.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full xl:w-auto flex-shrink-0">
              <a
                href={activeBook.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-extrabold text-sm sm:text-base rounded-xl shadow-lg shadow-[#25D366]/25 transition-all hover:scale-[1.03] active:scale-95 whitespace-nowrap"
              >
                <WhatsAppIcon className="w-5 h-5 flex-shrink-0" />
                <span>Order {activeBook.vol} Now — {activeBook.price}</span>
              </a>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <a
                  href={`tel:${PHONE_PRIMARY}`}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm rounded-xl border border-white/20 transition whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#F5D27A]" />
                  <span>{PHONE_PRIMARY_DISPLAY}</span>
                </a>

                <button
                  type="button"
                  onClick={handleShare}
                  title="Share Book Store link"
                  aria-label="Share Book Store link"
                  className="inline-flex items-center justify-center gap-1.5 p-3.5 bg-white/10 hover:bg-white/20 text-[#F5D27A] rounded-xl border border-white/20 transition cursor-pointer"
                >
                  {copiedKey === 'shared' ? (
                    <Check className="w-4 h-4 text-[#25D366]" />
                  ) : (
                    <Share2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Complete 3-Volume Storefront Grid */}
        <div className="mt-12 sm:mt-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#92400E] uppercase tracking-widest">
                <Layers className="w-3.5 h-3.5" />
                <span>Complete Published Collection</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1C1917] mt-1" style={{ fontFamily: 'Georgia, Cambria, "Times New Roman", serif' }}>
                All 3 Volumes by Dr. Rajesh Pathak
              </h3>
            </div>
            <a
              href={BUNDLE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold bg-[#1C1917] hover:bg-[#292524] text-[#F5D27A] shadow-md transition whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Order Complete 3-Book Set / Bulk Inquiry</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BOOKS.map((book) => {
              const isSelected = book.id === activeBook.id
              return (
                <article
                  key={book.id}
                  className={`rounded-2xl overflow-hidden bg-white border transition-all duration-300 flex flex-col hover:-translate-y-1 hover:shadow-2xl ${
                    isSelected
                      ? 'border-[#B4842A] ring-2 ring-[#E8C66E]/60 shadow-xl'
                      : 'border-[#DFD2BA] shadow-md'
                  }`}
                >
                  {/* Clean Header Strip ABOVE Cover (zero blocked cover titles!) */}
                  <div className="flex items-center justify-between px-4 py-2.5 bg-[#FAF7F2] border-b border-[#ECE3D3]">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#1C1917] text-[#F5D27A]">
                      {book.vol}
                    </span>
                    <span className="text-base font-extrabold text-[#1C1917]">
                      {book.price}{' '}
                      <span className="text-[10px] font-semibold text-[#78716C] uppercase">INR</span>
                    </span>
                  </div>

                  {/* Exact 2:3 Frame + object-contain = ZERO cropping across all 3 volumes! */}
                  <button
                    type="button"
                    onClick={() => handleSelectBook(book.id, 'mockup')}
                    className={`relative aspect-[2/3] w-full overflow-hidden ${book.cardBg || 'bg-[#1C1917]'} p-3 flex items-center justify-center cursor-pointer group`}
                    aria-label={`Preview ${book.title}`}
                  >
                    <picture className="w-full h-full flex items-center justify-center">
                      <source srcSet={book.frontWebp} type="image/webp" />
                      <img
                        src={book.frontJpg}
                        alt={`${book.title} ${book.vol} Cover`}
                        loading="lazy"
                        className="w-full h-full object-contain rounded-md shadow-xl transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </picture>
                  </button>

                  <div className="p-5 flex flex-col flex-1 justify-between gap-4 bg-white">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#78716C] mb-1.5">
                        <span className="inline-flex items-center gap-1">
                          <FileText className="w-3.5 h-3.5 text-[#A16207]" />
                          {book.pages}
                        </span>
                        <span className="text-[#92400E]">ISBN {book.isbn}</span>
                      </div>
                      <h4 className="text-lg font-extrabold text-[#1C1917] leading-snug" style={{ fontFamily: 'Georgia, Cambria, "Times New Roman", serif' }}>
                        {book.title}
                      </h4>
                      <p className="text-xs text-[#57534E] mt-1.5 leading-relaxed">
                        {book.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 pt-3 border-t border-[#ECE3D3]">
                      <button
                        type="button"
                        onClick={() => handleSelectBook(book.id, '3d')}
                        className="px-3.5 py-2.5 rounded-xl text-xs font-bold bg-[#F6F1E6] hover:bg-[#ECE3D3] text-[#1C1917] border border-[#DFD2BA] transition cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <Box className="w-3.5 h-3.5 text-[#A16207]" />
                        <span>3D View</span>
                      </button>
                      <a
                        href={book.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-extrabold bg-[#1C1917] hover:bg-[#B45309] text-white transition shadow-sm"
                      >
                        <ShoppingBag className="w-3.5 h-3.5 text-[#F5D27A] flex-shrink-0" />
                        <span>Buy • {book.price}</span>
                      </a>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        {/* Transparent Educational & Medical Disclaimer */}
        <div className="mt-9 rounded-2xl bg-white/90 border border-[#DFD2BA] p-4 sm:p-5 flex flex-col sm:flex-row items-start gap-3.5 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] border border-[#FDE68A] flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-5 h-5 text-[#92400E]" />
          </div>
          <div className="text-xs sm:text-[13px] leading-relaxed text-[#44403C]">
            <p className="font-extrabold text-[#1C1917] uppercase tracking-wider text-[11px] mb-1">
              Educational Disclaimer &amp; Ethical Publishing Notice
            </p>
            <p>
              Dr. Rajesh Pathak Publications offers <strong>educational books and academic reference literature only</strong> — no medicines or therapeutic products are sold through this Book Store. All three volumes are intended strictly for educational and clinical desk reference by qualified homoeopathic physicians, postgraduate scholars, and students, and do not constitute self-medication advice, diagnosis, or a substitute for individualized medical consultation. Special institutional discounts are available on bulk orders for colleges, study circles, and clinics.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}
