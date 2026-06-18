import { useState, type FormEvent } from 'react'
import { HiOutlineCheckCircle } from 'react-icons/hi2'

interface FormData {
  name: string
  email: string
  phone: string
}

interface FormErrors {
  name?: string
  email?: string
  phone?: string
}

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error'

const benefits = [
  'Small batch sizes for personalized attention',
  'Certificate of completion included',
  'Doubt-clearing sessions after each class',
  'Recordings available for missed sessions',
]

export default function RegistrationForm() {
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', phone: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [serverMsg, setServerMsg] = useState('')

  const validate = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^\d{10,}$/.test(formData.phone.replace(/[\s\-+()]/g, ''))) {
      newErrors.phone = 'Enter a valid phone number (min 10 digits)'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setStatus('loading')
    setServerMsg('')

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (res.ok) {
        setStatus('success')
        setServerMsg(data.message || 'Registration successful!')
        setFormData({ name: '', email: '', phone: '' })
      } else {
        setStatus('error')
        setServerMsg(data.errors?.join(', ') || data.message || 'Something went wrong')
      }
    } catch {
      setStatus('error')
      setServerMsg('Could not connect to server. Please try again later.')
    }
  }

  return (
    <section id="register" className="py-24 bg-gray-50 dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* section heading */}
        <div className="text-center mb-16">
          <p className="text-primary dark:text-primary-light font-semibold text-sm tracking-widest uppercase mb-3">
            Join the Workshop
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white" style={{ fontFamily: 'Poppins' }}>
            Register Your Child Today
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-purple-500 rounded-full mx-auto mt-5" />
        </div>

        <div className="grid lg:grid-cols-2 gap-14 items-start">

          {/* left - benefits */}
          <div>
            <p className="text-gray-600 dark:text-slate-400 leading-relaxed mb-8">
              Fill in the form and our team will reach out within 24 hours
              with batch details and payment instructions. Early registrations
              get priority for batch selection.
            </p>

            <div className="space-y-4">
              {benefits.map((text, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-emerald-100 dark:bg-emerald-500/15 flex items-center justify-center shrink-0">
                    <HiOutlineCheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <p className="text-sm text-gray-700 dark:text-slate-300">{text}</p>
                </div>
              ))}
            </div>

            {/* trust signal */}
            <div className="mt-10 p-5 rounded-2xl border border-gray-100 dark:border-slate-700 bg-white dark:bg-slate-800">
              <div className="flex items-center gap-3">
                <div className="text-3xl">👨‍👩‍👧‍👦</div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">500+ parents trust us</p>
                  <p className="text-xs text-gray-500 dark:text-slate-500">Rated 4.8/5 by parents across India</p>
                </div>
              </div>
            </div>
          </div>

          {/* right - form card */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl shadow-gray-200/40 dark:shadow-black/20 border border-gray-100 dark:border-slate-700 p-8">
            {status === 'success' ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-500/15 flex items-center justify-center mx-auto mb-5">
                  <HiOutlineCheckCircle className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2" style={{ fontFamily: 'Poppins' }}>
                  You're All Set!
                </h3>
                <p className="text-sm text-gray-600 dark:text-slate-400 mb-6">{serverMsg}</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="text-primary dark:text-primary-light font-medium text-sm hover:underline"
                >
                  Register another child →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-7" style={{ fontFamily: 'Poppins' }}>
                  Enquiry Form
                </h3>

                {/* name */}
                <div className="mb-5">
                  <label htmlFor="reg-name" className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
                    Full Name
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    placeholder="e.g. Aarav Sharma"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className={`form-input w-full px-4 py-3 rounded-xl border ${
                      errors.name ? 'border-red-400 dark:border-red-500' : 'border-gray-200 dark:border-slate-600'
                    } bg-gray-50 dark:bg-slate-700/50 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-slate-500`}
                  />
                  {errors.name && <p className="text-xs text-red-500 mt-1.5">{errors.name}</p>}
                </div>

                {/* email */}
                <div className="mb-5">
                  <label htmlFor="reg-email" className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
                    Email Address
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    placeholder="parent@example.com"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className={`form-input w-full px-4 py-3 rounded-xl border ${
                      errors.email ? 'border-red-400 dark:border-red-500' : 'border-gray-200 dark:border-slate-600'
                    } bg-gray-50 dark:bg-slate-700/50 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-slate-500`}
                  />
                  {errors.email && <p className="text-xs text-red-500 mt-1.5">{errors.email}</p>}
                </div>

                {/* phone */}
                <div className="mb-7">
                  <label htmlFor="reg-phone" className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
                    Phone Number
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    placeholder="9876543210"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    className={`form-input w-full px-4 py-3 rounded-xl border ${
                      errors.phone ? 'border-red-400 dark:border-red-500' : 'border-gray-200 dark:border-slate-600'
                    } bg-gray-50 dark:bg-slate-700/50 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-slate-500`}
                  />
                  {errors.phone && <p className="text-xs text-red-500 mt-1.5">{errors.phone}</p>}
                </div>

                {/* server error */}
                {status === 'error' && (
                  <div className="bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 text-sm px-4 py-3 rounded-xl mb-5 border border-red-200 dark:border-red-500/20">
                    {serverMsg}
                  </div>
                )}

                {/* submit */}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-primary/25 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {status === 'loading' ? (
                    <>
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Submitting...
                    </>
                  ) : (
                    'Submit Enquiry'
                  )}
                </button>

                <p className="text-xs text-center text-gray-500 dark:text-slate-500 mt-4">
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
