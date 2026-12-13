import {
  collection,
  addDoc,
  setDoc,
  getDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where,
  serverTimestamp,
} from 'firebase/firestore'
import { db, isFirebaseConfigured } from '../lib/firebase'
import { EMAIL } from '../utils/constants'

const COLLECTION_NAME = 'articles'
const EMAIL_NOTIFY_TARGET = EMAIL || 'drrajesh81pathak@gmail.com'

export function createSlug(title) {
  const ascii = String(title || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 68)
  const suffix = Math.random().toString(36).slice(2, 6)
  return ascii ? `${ascii}-${suffix}` : `article-${Date.now().toString(36)}-${suffix}`
}

export async function compressImageToDataUrl(file, maxWidth = 1200, quality = 0.78) {
  return new Promise((resolve, reject) => {
    if (!file) return resolve('')
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Could not read image file.'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Unsupported image format.'))
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width)
        const w = Math.round(img.width * scale)
        const h = Math.round(img.height * scale)
        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, w, h)
        const dataUrl = canvas.toDataURL('image/jpeg', quality)
        if (dataUrl.length > 420000) {
          resolve(canvas.toDataURL('image/jpeg', 0.58))
        } else {
          resolve(dataUrl)
        }
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

export function normalizeContentBlocks(rawBody) {
  if (Array.isArray(rawBody)) return rawBody
  const text = String(rawBody || '').trim()
  if (!text) return []

  const paragraphs = text
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)

  return [
    {
      heading: 'Clinical Article Details',
      paragraphs,
    },
  ]
}

export function formatDocToUiArticle(snap) {
  const data = snap.data()
  const createdMs = data.createdAt?.toMillis ? data.createdAt.toMillis() : Date.now()
  const publishedMs = data.publishedAt?.toMillis ? data.publishedAt.toMillis() : createdMs
  const displayDate = data.date || new Date(publishedMs).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return {
    id: `fb-${snap.id}`,
    docId: snap.id,
    isLiveSubmission: true,
    targetType: data.targetType || 'blog', // 'blog' | 'journal'
    slug: data.slug || snap.id,
    titleHi: data.titleHi || data.title || '',
    titleEn: data.titleEn || data.title || '',
    date: displayDate,
    dateEn: displayDate,
    readTime: data.readTime || '4 min read',
    category: data.category || 'Clinical Homoeopathy',
    categoryEn: data.category || 'Clinical Homoeopathy',
    featured: Boolean(data.featured),
    isNew: true,
    image: data.imageUrl || '/images/blogs/obesity-chronic-inflammation-neurodegeneration.jpg',
    imageJpg: data.imageUrl || '/images/blogs/obesity-chronic-inflammation-neurodegeneration.jpg',
    author: data.authorName || 'Guest Physician',
    authorRole: data.authorQualification || '',
    authorEmail: data.authorEmail || '',
    authorPhone: data.authorPhone || '',
    authorCity: data.authorCity || '',
    authorImage: '/images/doctor/dr-rajesh-pathak-portrait.webp',
    exactDoctorQuote: data.exactQuote || data.summary || '',
    summary: data.summary || '',
    highlights: Array.isArray(data.highlights) && data.highlights.length > 0
      ? data.highlights
      : [data.summary].filter(Boolean),
    content: normalizeContentBlocks(data.bodyText || data.content),
    bodyText: data.bodyText || '',
    keywords: Array.isArray(data.keywords) ? data.keywords : [],
    status: data.status || 'pending',
    createdAtMs: createdMs,
    publishedAtMs: publishedMs,
    verifiedBy: data.verifiedBy || '',
  }
}

export async function fetchPublishedArticles() {
  if (!isFirebaseConfigured || !db) return []
  try {
    const q = query(
      collection(db, COLLECTION_NAME),
      where('status', '==', 'published')
    )
    const snapshot = await getDocs(q)
    const items = snapshot.docs.map(formatDocToUiArticle)
    return items.sort((a, b) => b.publishedAtMs - a.publishedAtMs)
  } catch (err) {
    console.warn('Could not load Firestore published articles:', err)
    return []
  }
}

export async function fetchAllArticlesForAdmin() {
  if (!isFirebaseConfigured || !db) return []
  const snapshot = await getDocs(collection(db, COLLECTION_NAME))
  const items = await Promise.all(
    snapshot.docs.map(async (snap) => {
      const ui = formatDocToUiArticle(snap)
      try {
        const privSnap = await getDoc(doc(db, COLLECTION_NAME, snap.id, 'private_contact', 'meta'))
        if (privSnap.exists()) {
          const priv = privSnap.data()
          ui.authorEmail = priv.authorEmail || ''
          ui.authorPhone = priv.authorPhone || ''
        }
      } catch {
        // Private contact optional for direct admin posts
      }
      return ui
    })
  )
  return items.sort((a, b) => b.createdAtMs - a.createdAtMs)
}

export async function sendSubmissionEmailAlert(article) {
  const sectionLabel =
    article.targetType === 'journal'
      ? 'Research Journal of Homoeopathy (Monthly e-Journal)'
      : 'Health Blogs (स्वास्थ्य संदेश)'

  const payload = {
    _subject: `New Article Verification Request: ${article.title}`,
    _template: 'table',
    _captcha: 'false',
    Section: sectionLabel,
    Title: article.title,
    Author: `${article.authorName} (${article.authorQualification || 'Contributor'})`,
    Author_Email: article.authorEmail,
    Author_WhatsApp: article.authorPhone || 'Not provided',
    Category: article.category,
    Summary: article.summary,
    Admin_Panel_Verify_Link: 'https://drrajeshpathak.com/admin',
  }

  try {
    const resp = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(EMAIL_NOTIFY_TARGET)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    })
    return resp.ok
  } catch (err) {
    console.warn('Email notification failed gracefully:', err)
    return false
  }
}

export async function submitAuthorArticle(formData, initialStatus = 'pending', verifiedBy = '') {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase database is not connected yet. Please configure Firebase settings first.')
  }

  const cleanTitle = formData.title.trim()
  const slug = createSlug(cleanTitle)
  const docPayload = {
    targetType: formData.targetType === 'journal' ? 'journal' : 'blog',
    slug,
    title: cleanTitle,
    titleHi: cleanTitle,
    titleEn: formData.titleEn?.trim() || cleanTitle,
    category: formData.category.trim() || 'Classical Homoeopathy',
    authorName: formData.authorName.trim(),
    authorQualification: formData.authorQualification.trim(),
    authorCity: formData.authorCity?.trim() || '',
    summary: formData.summary.trim(),
    exactQuote: formData.exactQuote?.trim() || formData.summary.trim(),
    bodyText: formData.bodyText.trim(),
    keywords: String(formData.keywords || '')
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean),
    imageUrl: formData.imageUrl?.trim() || '',
    status: initialStatus,
    verifiedBy,
    createdAt: serverTimestamp(),
    publishedAt: initialStatus === 'published' ? serverTimestamp() : null,
  }

  const ref = await addDoc(collection(db, COLLECTION_NAME), docPayload)

  const contactEmail = formData.authorEmail?.trim() || ''
  const contactPhone = formData.authorPhone?.trim() || ''
  if (contactEmail || contactPhone) {
    await setDoc(doc(db, COLLECTION_NAME, ref.id, 'private_contact', 'meta'), {
      authorEmail: contactEmail,
      authorPhone: contactPhone,
      createdAt: serverTimestamp(),
    })
  }

  let emailSent = false
  if (initialStatus === 'pending') {
    emailSent = await sendSubmissionEmailAlert({
      ...docPayload,
      authorEmail: contactEmail,
      authorPhone: contactPhone,
    })
  }

  return { id: ref.id, slug, emailSent }
}

export async function updateArticleAsAdmin(docId, updates, nextStatus = null, editorEmail = '') {
  if (!isFirebaseConfigured || !db) throw new Error('Firebase not configured')
  const ref = doc(db, COLLECTION_NAME, docId)
  const cleanUpdates = {
    title: updates.titleHi || updates.title,
    titleHi: updates.titleHi || updates.title,
    titleEn: updates.titleEn || updates.titleHi || updates.title,
    targetType: updates.targetType === 'journal' ? 'journal' : 'blog',
    category: updates.category,
    authorName: updates.author,
    authorQualification: updates.authorRole || '',
    summary: updates.summary,
    exactQuote: updates.exactDoctorQuote,
    bodyText: updates.bodyText,
    imageUrl: updates.imageUrl,
    keywords: Array.isArray(updates.keywords)
      ? updates.keywords
      : String(updates.keywords || '')
          .split(',')
          .map((k) => k.trim())
          .filter(Boolean),
    updatedAt: serverTimestamp(),
  }

  if (nextStatus) {
    cleanUpdates.status = nextStatus
    if (nextStatus === 'published') {
      cleanUpdates.verifiedBy = editorEmail || EMAIL_NOTIFY_TARGET
      cleanUpdates.publishedAt = serverTimestamp()
    }
  }

  await updateDoc(ref, cleanUpdates)
}

export async function updateArticleStatusAsAdmin(docId, nextStatus, editorEmail = '') {
  if (!isFirebaseConfigured || !db) throw new Error('Firebase not configured')
  const ref = doc(db, COLLECTION_NAME, docId)
  const payload = {
    status: nextStatus,
    updatedAt: serverTimestamp(),
  }
  if (nextStatus === 'published') {
    payload.verifiedBy = editorEmail || EMAIL_NOTIFY_TARGET
    payload.publishedAt = serverTimestamp()
  }
  await updateDoc(ref, payload)
}

export async function deleteArticleAsAdmin(docId) {
  if (!isFirebaseConfigured || !db) throw new Error('Firebase not configured')
  await deleteDoc(doc(db, COLLECTION_NAME, docId))
}
