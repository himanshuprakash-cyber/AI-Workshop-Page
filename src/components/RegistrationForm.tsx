import { useState, type FormEvent } from 'react'
import { HiOutlineCheckCircle } from 'react-icons/hi2'

interface FormData { name: string; email: string; phone: string }
interface FormErrors { name?: string; email?: string; phone?: string }
type Status = 'idle' | 'loading' | 'success' | 'error'

const perks = [
  'Small batch sizes — max 15 students per batch',
  'Certificate of completion for every student',
  'Doubt-clearing sessions after each class',
  'Session recordings shared for revision',
]

export default function RegistrationForm() {
  const [form, setForm] = useState<FormData>({ name: '', email: '', phone: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [msg, setMsg] = useState('')

  const validate = (): boolean => {
    const e: FormErrors = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.phone.trim()) e.phone = 'Phone is required'
    else if (!/^\d{10,}$/.test(form.phone.replace(/[\s\-+()]/g, ''))) e.phone = 'Min 10 digits required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const set = (key: keyof FormData, val: string) => {
    setForm(p => ({ ...p, [key]: val }))
    if (errors[key]) setErrors(p => ({ ...p, [key]: undefined }))
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setStatus('loading'); setMsg('')
    try {
      const r = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const d = await r.json()
      if (r.ok) {
        setStatus('success')
        setMsg(d.message || 'Submitted successfully!')
        setForm({ name: '', email: '', phone: '' })
      } else {
        setStatus('error')
        setMsg(d.errors?.join(', ') || d.message || 'Something went wrong')
      }
    } catch {
      setStatus('error')
      setMsg('Could not reach the server. Try again later.')
    }
  }

  const inputClass = (field: keyof FormData) =>
    `form-input w-full px-5 py-4 rounded-2xl border-2 text-sm bg-gray-50 dark:bg-gray-700/40 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 ${
      errors[field] ? 'border-red-400 dark:border-red-500' : 'border-gray-200 dark:border-gray-700'
    }`

  return (
    <section id="register" className="py-32 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">

        {/* heading */}
        <div className="text-center mb-20">
          <p className="text-primary dark:text-primary-light font-bold text-xs tracking-[0.2em] uppercase mb-4">
            Join the Workshop
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mb-5">
            Register Your Child Today
          </h2>
          <div className="w-14 h-1 bg-gradient-to-r from-primary to-purple-500 rounded-full mx-auto mb-6" />
          <p className="text-gray-500 dark:text-gray-400 max-w-lg mx-auto leading-relaxed">
            Fill in the form and our team will reach out within 24 hours with batch details and payment info.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-start">

          {/* left — perks */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-8">
              Why parents choose us
            </h3>

            <div className="space-y-5">
              {perks.map((text, i) => (
                <div
                  key={i}
                  className="flex items-start gap-5 p-6 rounded-2xl bg-white dark:bg-gray-800/60 border border-gray-100 dark:border-gray-800"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center shrink-0">
                    <HiOutlineCheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed pt-2">
                    {text}
                  </p>
                </div>
              ))}
            </div>

            {/* trust */}
            <div className="mt-8 p-7 rounded-2xl bg-white dark:bg-gray-800/60 border border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-5">
                <span className="text-4xl">👨‍👩‍👧‍👦</span>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white">500+ parents trust us</p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">Rated 4.8 / 5 across India</p>
                </div>
              </div>
            </div>
          </div>

          {/* right — form */}
          <div className="bg-white dark:bg-gray-800/80 rounded-3xl shadow-2xl shadow-gray-200/60 dark:shadow-black/30 border border-gray-100 dark:border-gray-800 p-10 sm:p-12">

            {status === 'success' ? (
              <div className="text-center py-14">
                <div className="w-20 h-20 rounded-full bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center mx-auto mb-7">
                  <HiOutlineCheckCircle className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-3">
                  You're All Set!
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">{msg}</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="text-primary dark:text-primary-light font-semibold text-sm hover:underline"
                >
                  Register another child →
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="text-center mb-10">
                  <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white">
                    Enquiry Form
                  </h3>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-2 tracking-wide">
                    All fields are required
                  </p>
                </div>

                {/* name */}
                <div className="mb-7">
                  <label htmlFor="f-name" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">
                    Full Name
                  </label>
                  <input
                    id="f-name"
                    type="text"
                    placeholder="e.g. Aarav Sharma"
                    value={form.name}
                    onChange={(e) => set('name', e.target.value)}
                    className={inputClass('name')}
                  />
                  {errors.name && <p className="text-xs text-red-500 mt-2 ml-1">{errors.name}</p>}
                </div>

                {/* email */}
                <div className="mb-7">
                  <label htmlFor="f-email" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">
                    Email Address
                  </label>
                  <input
                    id="f-email"
                    type="email"
                    placeholder="parent@example.com"
                    value={form.email}
                    onChange={(e) => set('email', e.target.value)}
                    className={inputClass('email')}
                  />
                  {errors.email && <p className="text-xs text-red-500 mt-2 ml-1">{errors.email}</p>}
                </div>

                {/* phone */}
                <div className="mb-10">
                  <label htmlFor="f-phone" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">
                    Phone Number
                  </label>
                  <input
                    id="f-phone"
                    type="tel"
                    placeholder="9876543210"
                    value={form.phone}
                    onChange={(e) => set('phone', e.target.value)}
                    className={inputClass('phone')}
                  />
                  {errors.phone && <p className="text-xs text-red-500 mt-2 ml-1">{errors.phone}</p>}
                </div>

                {status === 'error' && (
                  <div className="bg-red-50 dark:bg-red-500/8 text-red-600 dark:text-red-400 text-sm px-5 py-4 rounded-2xl mb-7 border border-red-200 dark:border-red-500/15">
                    {msg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full py-4.5 rounded-2xl bg-primary hover:bg-primary-dark text-white font-bold text-base tracking-wide transition-all duration-200 hover:shadow-xl hover:shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2.5"
                >
                  {status === 'loading' ? (
                    <>
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Submitting...
                    </>
                  ) : (
                    'Submit Enquiry'
                  )}
                </button>

                <p className="text-[11px] text-center text-gray-400 dark:text-gray-500 mt-6">
                  By submitting, you agree to be contacted regarding the workshop.
                </p>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  )
}
