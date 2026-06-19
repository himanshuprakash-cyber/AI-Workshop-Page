import { useState, type FormEvent } from 'react'
import {
  HiOutlineArrowRight,
  HiOutlineCheckCircle,
  HiOutlineEnvelope,
  HiOutlinePhone,
  HiOutlineUser,
} from 'react-icons/hi2'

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

type Status = 'idle' | 'loading' | 'success' | 'error'

const perks = [
  'Live instructor-led online classes',
  'Beginner-friendly robotics and AI projects',
  'Small batches with guided practice',
  'Digital certificate after project submission',
]

export default function RegistrationForm() {
  const [form, setForm] = useState<FormData>({ name: '', email: '', phone: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  const validate = () => {
    const nextErrors: FormErrors = {}

    if (!form.name.trim()) {
      nextErrors.name = 'Name is required'
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address'
    }

    const digits = form.phone.replace(/\D/g, '')
    if (!form.phone.trim()) {
      nextErrors.phone = 'Phone number is required'
    } else if (digits.length < 10) {
      nextErrors.phone = 'Enter at least 10 digits'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const updateField = (field: keyof FormData, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }))
    }
  }

  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!validate()) return

    setStatus('loading')
    setMessage('')

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
        }),
      })
      const payload = await response.json()

      if (!response.ok) {
        setStatus('error')
        setMessage(payload.errors?.join(', ') || payload.message || 'Please check the form and try again.')
        return
      }

      setStatus('success')
      setMessage(payload.message || 'Registration enquiry submitted successfully.')
      setForm({ name: '', email: '', phone: '' })
    } catch {
      setStatus('error')
      setMessage('Could not reach the server. Please make sure the Express API is running.')
    }
  }

  const inputClass = (field: keyof FormData) =>
    `form-input w-full rounded-lg border-2 bg-white px-4 py-3.5 font-semibold text-ink placeholder:text-slate-400 ${
      errors[field] ? 'border-red-400' : 'border-[#e8dfd2]'
    }`

  return (
    <section id="register" className="bg-[#f2fbff] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1fr] lg:items-start">
          <div className="rounded-lg border-2 border-[#19213d] bg-white p-6 shadow-[0_8px_0_#bfe7ff] sm:p-8">
            <p className="text-sm font-black uppercase text-[#1e9bf0]">Registration Form</p>
            <h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">
              Enroll for the AI & Robotics Summer Workshop
            </h2>
            <p className="mt-4 font-semibold text-slate-600">
              Submit the enquiry form and the workshop team will contact you with batch timing and payment details.
            </p>

            <div className="mt-8 space-y-4">
              {perks.map((perk) => (
                <div key={perk} className="flex items-start gap-3 rounded-lg bg-[#fff8e8] p-4">
                  <HiOutlineCheckCircle className="mt-0.5 shrink-0 text-[#72bf44]" size={22} aria-hidden="true" />
                  <p className="font-bold text-slate-700">{perk}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-lg bg-primary p-5 text-white">
              <p className="text-sm font-black uppercase">Workshop Fee</p>
              <p className="mt-1 text-4xl font-black">₹2,999</p>
              <p className="mt-1 font-bold text-white/85">4 weeks, online mode, ages 8-14 years</p>
            </div>
          </div>

          <div className="rounded-lg border border-[#d8ecf7] bg-white p-6 shadow-xl shadow-[#8edcff]/20 sm:p-8">
            {status === 'success' ? (
              <div className="py-12 text-center">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#e9f8f1] text-[#21a77b]">
                  <HiOutlineCheckCircle size={34} aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-2xl font-black text-ink">Enquiry Submitted</h3>
                <p className="mx-auto mt-3 max-w-md font-semibold text-slate-600">{message}</p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-black text-white"
                >
                  Register another child
                  <HiOutlineArrowRight aria-hidden="true" />
                </button>
              </div>
            ) : (
              <form onSubmit={submitForm} noValidate>
                <div className="grid gap-6">
                  <div>
                    <label htmlFor="name" className="mb-2 flex items-center gap-2 text-sm font-black text-ink">
                      <HiOutlineUser aria-hidden="true" />
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={(event) => updateField('name', event.target.value)}
                      className={inputClass('name')}
                      placeholder="Parent or child name"
                      aria-invalid={Boolean(errors.name)}
                      required
                    />
                    {errors.name && <p className="mt-2 text-sm font-bold text-red-600">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-2 flex items-center gap-2 text-sm font-black text-ink">
                      <HiOutlineEnvelope aria-hidden="true" />
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(event) => updateField('email', event.target.value)}
                      className={inputClass('email')}
                      placeholder="parent@example.com"
                      aria-invalid={Boolean(errors.email)}
                      required
                    />
                    {errors.email && <p className="mt-2 text-sm font-bold text-red-600">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone" className="mb-2 flex items-center gap-2 text-sm font-black text-ink">
                      <HiOutlinePhone aria-hidden="true" />
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(event) => updateField('phone', event.target.value)}
                      className={inputClass('phone')}
                      placeholder="9876543210"
                      aria-invalid={Boolean(errors.phone)}
                      required
                    />
                    {errors.phone && <p className="mt-2 text-sm font-bold text-red-600">{errors.phone}</p>}
                  </div>
                </div>

                {status === 'error' && (
                  <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 font-bold text-red-700">
                    {message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-black text-white shadow-[0_8px_0_#5b21c9] transition hover:-translate-y-0.5 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === 'loading' ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
                      Submitting
                    </>
                  ) : (
                    <>
                      Submit Enquiry
                      <HiOutlineArrowRight aria-hidden="true" />
                    </>
                  )}
                </button>

                <p className="mt-5 text-center text-sm font-semibold text-slate-500">
                  All fields are required. We use these details only to respond to your workshop enquiry.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
