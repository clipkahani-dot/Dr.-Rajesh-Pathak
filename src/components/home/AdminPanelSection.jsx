import { useState, useEffect } from 'react'
import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import {
  ShieldCheck,
  LogOut,
  CheckCircle2,
  Clock,
  XCircle,
  Edit3,
  Trash2,
  Plus,
  RefreshCw,
  AlertCircle,
  Save,
  X,
  Lock,
} from 'lucide-react'
import {
  auth,
  googleProvider,
  isFirebaseConfigured,
  isAuthorizedEditor,
  ADMIN_EMAILS,
} from '../../lib/firebase'
import {
  fetchAllArticlesForAdmin,
  updateArticleAsAdmin,
  updateArticleStatusAsAdmin,
  deleteArticleAsAdmin,
  submitAuthorArticle,
  compressImageToDataUrl,
} from '../../services/articlesService'

export default function AdminPanelSection({ setActiveTab }) {
  const [user, setUser] = useState(null)
  const [authReady, setAuthReady] = useState(!isFirebaseConfigured)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState('')

  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(false)
  const [filterTab, setFilterTab] = useState('pending') // 'pending' | 'published' | 'rejected'
  const [editingItem, setEditingItem] = useState(null)
  const [creatingNew, setCreatingNew] = useState(false)
  const [saving, setSaving] = useState(false)
  const [statusMsg, setStatusMsg] = useState('')

  useEffect(() => {
    if (!auth) return
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u)
      setAuthReady(true)
    })
    return () => unsub()
  }, [])

  const loadArticles = async () => {
    if (!isAuthorizedEditor(user)) return
    setLoading(true)
    setAuthError('')
    try {
      const list = await fetchAllArticlesForAdmin()
      setArticles(list)
    } catch (err) {
      setAuthError(err.message || 'Could not load articles from Firestore.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (isAuthorizedEditor(user)) {
      loadArticles()
    }
  }, [user])

  const handleGoogleLogin = async () => {
    setAuthError('')
    try {
      await signInWithPopup(auth, googleProvider)
    } catch (err) {
      setAuthError(err.message || 'Google login failed.')
    }
  }

  const handleEmailLogin = async (e) => {
    e.preventDefault()
    setAuthError('')
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password)
    } catch (err) {
      setAuthError(err.message || 'Invalid credentials.')
    }
  }

  const handleLogout = async () => {
    if (auth) await signOut(auth)
    setArticles([])
  }

  const handleSaveEdit = async (publishImmediately = false) => {
    if (!editingItem) return
    setSaving(true)
    setStatusMsg('')
    try {
      const nextStatus = publishImmediately ? 'published' : null
      await updateArticleAsAdmin(editingItem.docId, editingItem, nextStatus, user?.email)
      setEditingItem(null)
      setStatusMsg(publishImmediately ? 'Article verified & published live!' : 'Changes saved.')
      await loadArticles()
    } catch (err) {
      setAuthError(err.message || 'Save failed.')
    } finally {
      setSaving(false)
    }
  }

  const handleCreateDirect = async (e) => {
    e.preventDefault()
    if (!editingItem) return
    setSaving(true)
    setAuthError('')
    try {
      await submitAuthorArticle(
        {
          targetType: editingItem.targetType || 'blog',
          authorName: editingItem.author || 'Dr Rajesh Pathak MD Homoeopath',
          authorQualification: editingItem.authorRole || '',
          authorEmail: user?.email || 'drrajesh81pathak@gmail.com',
          title: editingItem.titleHi || '',
          category: editingItem.category || 'Clinical Homoeopathy',
          exactQuote: editingItem.exactDoctorQuote || '',
          summary: editingItem.summary || '',
          bodyText: editingItem.bodyText || '',
          imageUrl: editingItem.imageUrl || '',
        },
        'published',
        user?.email
      )
      setCreatingNew(false)
      setEditingItem(null)
      setStatusMsg('New article published live immediately!')
      await loadArticles()
    } catch (err) {
      setAuthError(err.message || 'Could not publish.')
    } finally {
      setSaving(false)
    }
  }

  const handleStatusChange = async (docId, nextStatus) => {
    setSaving(true)
    try {
      await updateArticleStatusAsAdmin(docId, nextStatus, user?.email)
      setStatusMsg(`Status updated to ${nextStatus}.`)
      await loadArticles()
    } catch (err) {
      setAuthError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (docId) => {
    if (!window.confirm('Delete this submission permanently?')) return
    setSaving(true)
    try {
      await deleteArticleAsAdmin(docId)
      setStatusMsg('Submission deleted.')
      await loadArticles()
    } catch (err) {
      setAuthError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (!isFirebaseConfigured) {
    return (
      <section className="py-12 min-h-screen bg-gray-50">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-3xl border border-amber-300 p-8 shadow-lg space-y-4">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <AlertCircle className="w-6 h-6 text-amber-600" />
              Admin Panel — Firebase Connection Pending
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed">
              Firebase project environment variables (`VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_PROJECT_ID`, etc.) configure hote hi Editor Admin Panel (`/admin`) turant active ho jayega.
            </p>
          </div>
        </div>
      </section>
    )
  }

  if (!authReady) {
    return <div className="py-24 text-center text-sm text-emerald-700 font-hindi">Loading Editor Portal...</div>
  }

  if (!user || !isAuthorizedEditor(user)) {
    return (
      <section className="py-12 min-h-screen bg-gradient-to-b from-emerald-50/40 via-white to-gray-50">
        <div className="max-w-md mx-auto px-4">
          <div className="bg-white rounded-3xl border border-gray-200 shadow-xl p-7 space-y-5">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 mx-auto flex items-center justify-center">
                <Lock className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-extrabold text-gray-900">
                Editor Verification Portal
              </h2>
              <p className="text-xs text-gray-600">
                Restricted to Authorized Editor ({ADMIN_EMAILS[0]})
              </p>
            </div>

            {user && !isAuthorizedEditor(user) && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 space-y-2">
                <div>Signed in as <strong>{user.email}</strong> — this email is not listed as Editor.</div>
                <button onClick={handleLogout} className="underline font-bold">Sign out &amp; switch account</button>
              </div>
            )}

            {authError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                {authError}
              </div>
            )}

            <button
              onClick={handleGoogleLogin}
              className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm shadow transition flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Sign in with Google ({ADMIN_EMAILS[0]})</span>
            </button>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-gray-200" />
              <span className="flex-shrink mx-3 text-gray-400 text-[11px] uppercase">or Email &amp; Password</span>
              <div className="flex-grow border-t border-gray-200" />
            </div>

            <form onSubmit={handleEmailLogin} className="space-y-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="drrajesh81pathak@gmail.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gray-900 hover:bg-black text-white font-bold text-sm transition"
              >
                Login to Editor Desk
              </button>
            </form>
          </div>
        </div>
      </section>
    )
  }

  const filtered = articles.filter((a) => a.status === filterTab)
  const counts = {
    pending: articles.filter((a) => a.status === 'pending').length,
    published: articles.filter((a) => a.status === 'published').length,
    rejected: articles.filter((a) => a.status === 'rejected').length,
  }

  return (
    <section className="py-8 sm:py-10 min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">

        {/* Top Bar */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
              <ShieldCheck className="w-4 h-4" />
              <span>Editor Logged In: {user.email}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mt-0.5">
              Editorial Verification &amp; Publishing Desk
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => {
                setCreatingNew(true)
                setEditingItem({
                  targetType: 'blog',
                  titleHi: '',
                  category: 'Clinical Homoeopathy',
                  author: 'Dr Rajesh Pathak MD Homoeopath',
                  authorRole: '',
                  exactDoctorQuote: '',
                  summary: '',
                  bodyText: '',
                  imageUrl: '',
                })
              }}
              className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm"
            >
              <Plus className="w-4 h-4" /> Write &amp; Publish Directly
            </button>
            <button
              onClick={loadArticles}
              className="px-3.5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold flex items-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh
            </button>
            <button
              onClick={handleLogout}
              className="px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>

        {statusMsg && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center justify-between">
            <span>{statusMsg}</span>
            <button onClick={() => setStatusMsg('')}><X className="w-4 h-4" /></button>
          </div>
        )}
        {authError && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-300 text-red-800 text-xs font-bold">
            {authError}
          </div>
        )}

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'pending', label: `Pending Review (${counts.pending})`, icon: Clock },
            { id: 'published', label: `Published Live (${counts.published})`, icon: CheckCircle2 },
            { id: 'rejected', label: `Archived / Rejected (${counts.rejected})`, icon: XCircle },
          ].map((t) => {
            const Icon = t.icon
            const active = filterTab === t.id
            return (
              <button
                key={t.id}
                onClick={() => setFilterTab(t.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition ${
                  active
                    ? 'bg-emerald-800 text-white shadow'
                    : 'bg-white text-gray-700 border border-gray-200 hover:bg-emerald-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
              </button>
            )
          })}
        </div>

        {/* Articles List */}
        {loading ? (
          <div className="p-12 text-center text-sm text-gray-500">Loading submissions...</div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center text-sm text-gray-500">
            No submissions in <strong>{filterTab}</strong> queue right now.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filtered.map((item) => (
              <div key={item.docId} className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col md:flex-row gap-5 justify-between">
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="px-2.5 py-0.5 rounded-full font-bold bg-emerald-100 text-emerald-800">
                      {item.targetType === 'journal' ? 'Research Journal' : 'Health Blogs'}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700 font-semibold">
                      {item.category}
                    </span>
                    <span className="text-gray-500">{item.date}</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-gray-900">{item.titleHi}</h3>
                  <div className="text-xs text-gray-600">
                    Author: <strong>{item.author}</strong> {item.authorRole ? `(${item.authorRole})` : ''} • {item.authorEmail} {item.authorPhone ? `• ${item.authorPhone}` : ''}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 line-clamp-2">{item.summary}</p>
                </div>

                <div className="flex flex-wrap md:flex-col gap-2 justify-center flex-shrink-0">
                  <button
                    onClick={() => {
                      setCreatingNew(false)
                      setEditingItem({
                        ...item,
                        imageUrl: item.image || '',
                        bodyText: item.bodyText || (item.content?.[0]?.paragraphs?.join('\n\n') || ''),
                      })
                    }}
                    className="px-4 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold flex items-center gap-1.5"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Edit / Inspect
                  </button>
                  {item.status !== 'published' ? (
                    <button
                      onClick={() => handleStatusChange(item.docId, 'published')}
                      disabled={saving}
                      className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Verify &amp; Publish
                    </button>
                  ) : (
                    <button
                      onClick={() => handleStatusChange(item.docId, 'pending')}
                      disabled={saving}
                      className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold"
                    >
                      Move to Draft
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(item.docId)}
                    disabled={saving}
                    className="px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold flex items-center gap-1.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Editor Modal */}
        {editingItem && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="text-lg font-extrabold text-gray-900">
                  {creatingNew ? 'Write & Publish New Article' : 'Edit & Verify Submission'}
                </h3>
                <button onClick={() => { setEditingItem(null); setCreatingNew(false) }} className="p-1.5 rounded-lg hover:bg-gray-100">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Section</label>
                  <select
                    value={editingItem.targetType}
                    onChange={(e) => setEditingItem({ ...editingItem, targetType: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-gray-300"
                  >
                    <option value="blog">Health Blogs (स्वास्थ्य संदेश)</option>
                    <option value="journal">Research Journal of Homoeopathy</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Category</label>
                  <input
                    type="text"
                    value={editingItem.category || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-gray-300"
                  />
                </div>
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Author Name</label>
                  <input
                    type="text"
                    value={editingItem.author || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, author: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-gray-300"
                  />
                </div>
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Qualification</label>
                  <input
                    type="text"
                    value={editingItem.authorRole || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, authorRole: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-gray-300"
                  />
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Article Title</label>
                  <input
                    type="text"
                    value={editingItem.titleHi || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, titleHi: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Highlight Quote</label>
                  <input
                    type="text"
                    value={editingItem.exactDoctorQuote || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, exactDoctorQuote: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-gray-300"
                  />
                </div>
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Summary / Abstract</label>
                  <textarea
                    rows={3}
                    value={editingItem.summary || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, summary: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-gray-300"
                  />
                </div>
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Full Body Text</label>
                  <textarea
                    rows={7}
                    value={editingItem.bodyText || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, bodyText: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 leading-relaxed"
                  />
                </div>
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Cover Image Upload / URL</label>
                  <div className="flex flex-wrap gap-2 items-center">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const f = e.target.files?.[0]
                        if (f) {
                          const url = await compressImageToDataUrl(f)
                          setEditingItem({ ...editingItem, imageUrl: url })
                        }
                      }}
                      className="text-xs"
                    />
                    <input
                      type="text"
                      value={editingItem.imageUrl || ''}
                      onChange={(e) => setEditingItem({ ...editingItem, imageUrl: e.target.value })}
                      placeholder="Image URL"
                      className="flex-1 px-3 py-1.5 rounded-xl border border-gray-300"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap justify-end gap-2.5 pt-3 border-t">
                <button
                  onClick={() => { setEditingItem(null); setCreatingNew(false) }}
                  className="px-4 py-2 rounded-xl bg-gray-100 text-gray-700 text-xs font-bold"
                >
                  Cancel
                </button>
                {creatingNew ? (
                  <button
                    onClick={handleCreateDirect}
                    disabled={saving}
                    className="px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Publish Live Now
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => handleSaveEdit(false)}
                      disabled={saving}
                      className="px-4 py-2 rounded-xl bg-gray-900 text-white text-xs font-bold flex items-center gap-1.5"
                    >
                      <Save className="w-3.5 h-3.5" /> Save Changes
                    </button>
                    <button
                      onClick={() => handleSaveEdit(true)}
                      disabled={saving}
                      className="px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-4 h-4" /> Save, Verify &amp; Publish Live
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
