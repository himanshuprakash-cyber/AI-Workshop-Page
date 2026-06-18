import { useState, type FormEvent } from 'react'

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
    // clear error for this field when user starts typing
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
    <section id="register" className="py-20 bg-surface">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* left side text */}
          <div>
            <p className="text-primary font-semibold text-sm tracking-wide uppercase mb-2">
              Join the Workshop
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Poppins' }}>
              Register Your Child Today
            </h2>
            <p className="text-muted leading-relaxed mb-6">
              Fill in the form and our team will get back to you within 24 hours
              with batch details and payment instructions. Early registrations
              get priority for batch selection.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                  ✓
                </div>
                <p className="text-sm text-gray-700">Small batch sizes for personalized attention</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                  ✓
                </div>
                <p className="text-sm text-gray-700">Certificate of completion included</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                  ✓
                </div>
                <p className="text-sm text-gray-700">Doubt-clearing sessions after each class</p>
              </div>
            </div>
          </div>

          {/* form card */}
          <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 p-8">
            {status === 'success' ? (
              <div className="text-center py-8">
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Poppins' }}>
                  You're All Set!
                </h3>
                <p className="text-muted text-sm mb-6">{serverMsg}</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="text-primary font-medium text-sm hover:underline"
                >
                  Register another child →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="text-lg font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Poppins' }}>
                  Enquiry Form
                </h3>

                {/* name field */}
                <div className="form-group mb-5">
                  <label htmlFor="reg-name" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    placeholder="e.g. Aarav Sharma"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.name ? 'border-red-400' : 'border-gray-200'
                    } bg-gray-50 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-200`}
                  />
                  {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                </div>

                {/* email field */}
                <div className="form-group mb-5">
                  <label htmlFor="reg-email" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    placeholder="parent@example.com"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.email ? 'border-red-400' : 'border-gray-200'
                    } bg-gray-50 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-200`}
                  />
                  {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                </div>

                {/* phone field */}
                <div className="form-group mb-6">
                  <label htmlFor="reg-phone" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    placeholder="9876543210"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.phone ? 'border-red-400' : 'border-gray-200'
                    } bg-gray-50 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-200`}
                  />
                  {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                </div>

                {/* error from server */}
                {status === 'error' && (
                  <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl mb-4">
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

                <p className="text-xs text-center text-muted mt-4">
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
