import React, { useState, useRef, useEffect } from 'react'
import { Copy, Check, Banknote, Upload, Send, X } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useAuth } from '../context/AuthContext'
import { API_BASE_URL } from '../config'

const PURPOSE_MAP = {
  'አስራት እና መባ': 'tithe',
  'የህንፃ ግንባታ': 'special_project',
  'የድሆች መርጃ': 'offering',
  'የሚሲዮን ስራ': 'other'
}

const MAX_IMAGE_BYTES = 5 * 1024 * 1024 // 5MB original file limit

// Read a picked image file, downscale it and return a compact data URL
// so the stored receipt stays small.
function readImageAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const img = new Image()
      img.onload = () => {
        const maxWidth = 1200
        const scale = Math.min(1, maxWidth / img.width)
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', 0.8))
      }
      img.onerror = () => reject(new Error('invalid-image'))
      img.src = reader.result
    }
    reader.onerror = () => reject(new Error('read-failed'))
    reader.readAsDataURL(file)
  })
}

const OfferingsPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [selectedPurpose, setSelectedPurpose] = useState('አስራት እና መባ')

  const { user, getToken } = useAuth()

  const [screenshot, setScreenshot] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)
  const [imageError, setImageError] = useState('')
  const [formAmount, setFormAmount] = useState('')
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const fileInputRef = useRef(null)

  useEffect(() => {
    if (user?.email) setEmail((prev) => prev || user.email)
  }, [user])

  const accounts = {
    'አስራት እና መባ': '10002zzzzzzzz',
    'የህንፃ ግንባታ': '10002zzzzzzzz',
    'የድሆች መርጃ': '10002zzzzzzzz',
    'የሚሲዮን ስራ': '10002zzzzzzzz'
  }

  const purposes = [
    { id: 'አስራት እና መባ', label: 'አስራት / መባ' },
    { id: 'የህንፃ ግንባታ', label: 'ህንፃ ግንባታ' },
    { id: 'የድሆች መርጃ', label: 'ድሆች መርጃ' },
    { id: 'የሚሲዮን ስራ', label: 'ሚሲዮን ስራ' }
  ]

  const handleCopy = () => {
    navigator.clipboard.writeText(accounts[selectedPurpose])
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > MAX_IMAGE_BYTES) {
      setImageError('ፎቶው በጣም ትልቅ ነው። እባክዎ ከ5MB ያነሰ ፎቶ ይምረጡ።')
      return
    }
    setImageError('')
    setScreenshot(file)
    setPreviewUrl(URL.createObjectURL(file))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Turn the picked receipt into a compact data URL the admin can view later.
    let receiptImage
    if (screenshot) {
      try {
        receiptImage = await readImageAsDataUrl(screenshot)
      } catch (err) {
        setImageError('ፎቶውን ማንበብ አልተቻለም። እባክዎ እንደገና ይሞክሩ።')
        setIsSubmitting(false)
        return
      }
    }

    try {
      const token = getToken()
      const res = await fetch(`${API_BASE_URL}/api/transactions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` })
        },
        body: JSON.stringify({
          amount: Number(formAmount),
          currency: 'ETB',
          purpose: PURPOSE_MAP[selectedPurpose] || 'offering',
          email,
          firstName: user?.firstName,
          lastName: user?.lastName,
          paymentMethod: 'bank_transfer',
          receiptImage
        })
      })
      const result = await res.json()
      if (result.success) {
        setIsSubmitted(true)
        setTimeout(() => {
          setIsSubmitted(false)
          setScreenshot(null)
          setPreviewUrl(null)
          setImageError('')
          setFormAmount('')
          if (fileInputRef.current) fileInputRef.current.value = ''
        }, 5000)
      } else {
        alert(result.message || 'ማረጋገጫውን መላክ አልተቻለም')
      }
    } catch (err) {
      alert('ችግር አጋጥሟል። እባክዎ እንደገና ይሞክሩ።')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="flex-1">
        <section className="max-w-4xl mx-auto px-6 pt-14 pb-10 border-b border-[var(--border-subtle)]">
          <p className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent-primary)] mb-3">
            አስራት እና መባ
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-4">
            መልካም መስጠት
          </h1>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed max-w-xl">
            እግዚአብሔር በደስታ የሚሰጠውን ይወዳል (፪ኛ ቆሮ. ፱፥፯)። የእርስዎ ስጦታ ለወንጌል መስፋፋት እና ለወገኖቻችን መርጃ ትልቅ አቅም ነው።
          </p>
        </section>

        <section className="max-w-4xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Bank Info */}
            <div className="p-6 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-mono-code text-[var(--text-secondary)]">የባንክ መረጃ (CBE)</p>
                  <h2 className="text-lg font-bold mt-0.5">{selectedPurpose}</h2>
                </div>
                <Banknote className="w-5 h-5 text-[var(--accent-primary)]" />
              </div>

              <div className="p-4 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-subtle)] flex items-center justify-between gap-3">
                <span className="font-mono-code text-lg font-bold">{accounts[selectedPurpose]}</span>
                <button
                  onClick={handleCopy}
                  className="px-3 py-1.5 rounded-md text-xs font-medium bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {copied ? <><Check className="w-3.5 h-3.5 text-emerald-500" /> ተቀድቷል</> : <><Copy className="w-3.5 h-3.5" /> ቅዳ</>}
                </button>
              </div>

              <p className="text-xs text-[var(--text-secondary)]">
                Account Name: <span className="text-[var(--text-primary)] font-medium">የኢትዮጵያ ሙሉ ወንጌል ቤ/ክ</span>
              </p>
            </div>

            {/* Receipt Form */}
            <div className="p-6 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-4">
              <h2 className="text-lg font-bold">የስጦታ ማረጋገጫ ይላኩ</h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs text-[var(--text-secondary)] mb-1.5">የስጦታው ዓይነት</label>
                  <select
                    value={selectedPurpose}
                    onChange={(e) => setSelectedPurpose(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm outline-none focus:border-[var(--accent-primary)]"
                  >
                    {purposes.map(p => (
                      <option key={p.id} value={p.id}>{p.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-[var(--text-secondary)] mb-1.5">ኢሜይል (ለደረሰኝ)</label>
                  <input
                    type="email"
                    required
                    placeholder="example@mail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm outline-none focus:border-[var(--accent-primary)]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[var(--text-secondary)] mb-1.5">የገንዘብ መጠን (ETB)</label>
                  <input
                    type="number"
                    required
                    min="1"
                    placeholder="0.00 ETB"
                    value={formAmount}
                    onChange={(e) => setFormAmount(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm outline-none focus:border-[var(--accent-primary)]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[var(--text-secondary)] mb-1.5">የደረሰኙ ፎቶ (Screenshot)</label>
                  <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="relative w-full aspect-video rounded-lg border border-dashed border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-[var(--accent-primary)] transition-colors overflow-hidden"
                  >
                    {previewUrl ? (
                      <div className="relative w-full h-full p-2 flex items-center justify-center">
                        <img src={previewUrl} alt="Preview" className="max-w-full max-h-full object-contain rounded" />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            setScreenshot(null)
                            setPreviewUrl(null)
                          }}
                          className="absolute top-2 right-2 w-7 h-7 bg-[var(--bg-secondary)] border border-[var(--border-subtle)] rounded-full flex items-center justify-center text-rose-500"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <Upload className="w-5 h-5 text-[var(--text-secondary)]" />
                        <span className="text-xs text-[var(--text-secondary)]">የደረሰኙን ፎቶ ለመጫን ይጫኑ</span>
                      </>
                    )}
                  </div>
                  {imageError && <p className="text-xs text-rose-500 mt-1.5">{imageError}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || isSubmitted}
                  className="w-full py-2.5 rounded-lg text-xs font-semibold bg-[var(--text-primary)] text-[var(--bg-primary)] hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSubmitted ? 'ተልኳል ✓' : isSubmitting ? 'በመላክ ላይ...' : <><Send className="w-3.5 h-3.5" /> ማረጋገጫውን ላክ</>}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default OfferingsPage
