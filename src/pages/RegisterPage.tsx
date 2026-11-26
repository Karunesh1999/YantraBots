import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate()
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [submitted, setSubmitted] = useState(false)

  const [childName, setChildName] = useState('')
  const [ageGrade, setAgeGrade] = useState('')
  const [location, setLocation] = useState('ashburn')
  const [parentEmail, setParentEmail] = useState('')
  const [parentPhone, setParentPhone] = useState('')
  const [selectedCourse, setSelectedCourse] = useState('discoverer-robotics')
  const [registrationType, setRegistrationType] = useState<'trial' | 'enroll'>('trial')

  const handleBack = () => {
    if (step > 1 && !submitted) {
      setStep((s) => (s - 1) as 1 | 2 | 3)
    } else {
      navigate(-1)
    }
  }

  return (
    <div className="min-h-screen max-w-[390px] mx-auto bg-light-surface flex flex-col">
      {/* Royal Blue Top App Bar with Back Arrow */}
      <header className="sticky top-0 z-20 bg-royal-blue text-light-on-primary px-4 py-3.5 flex items-center gap-3 shadow-sm">
        <button
          type="button"
          onClick={handleBack}
          aria-label="Go back"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-royal-blue-deep transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-[22px]">arrow_back</span>
        </button>
        <h1 className="font-headline text-headline-sm text-light-on-primary">
          Book a Trial / Register
        </h1>
      </header>

      <main className="flex-1 px-4 pt-5 pb-8 flex flex-col justify-between gap-6">
        <div className="flex flex-col gap-5">
          {/* 3-Step Horizontal Progress Indicator */}
          <nav aria-label="Registration steps" className="grid grid-cols-3 gap-2">
            <div className="flex flex-col gap-1.5">
              <div
                className={`h-1.5 rounded-full ${
                  step >= 1 ? 'bg-royal-blue' : 'bg-light-outline-variant'
                }`}
              />
              <span
                className={`font-body text-label-sm ${
                  step >= 1 ? 'text-royal-blue' : 'text-light-outline'
                }`}
              >
                1. Student Info
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <div
                className={`h-1.5 rounded-full ${
                  step >= 2 ? 'bg-royal-blue' : 'bg-light-outline-variant'
                }`}
              />
              <span
                className={`font-body text-label-sm ${
                  step >= 2 ? 'text-royal-blue' : 'text-light-outline'
                }`}
              >
                2. Class Selection
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <div
                className={`h-1.5 rounded-full ${
                  step >= 3 ? 'bg-royal-blue' : 'bg-light-outline-variant'
                }`}
              />
              <span
                className={`font-body text-label-sm ${
                  step >= 3 ? 'text-royal-blue' : 'text-light-outline'
                }`}
              >
                3. Payment
              </span>
            </div>
          </nav>

          {submitted ? (
            <div className="rounded-lg bg-pure-white p-6 border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] flex flex-col items-center text-center gap-3">
              <div className="h-12 w-12 rounded-full bg-success-bg text-success-text flex items-center justify-center">
                <span className="material-symbols-outlined text-[28px]">check_circle</span>
              </div>
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Registration Submitted!
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Thank you{childName ? `, ${childName}` : ''}! Our team will confirm your session
                via email at {parentEmail || 'your inbox'}.
              </p>
              <Link
                to="/"
                className="mt-2 inline-flex items-center justify-center rounded-md bg-royal-blue px-5 py-2.5 text-light-on-primary font-body text-label-lg"
              >
                Back to Home
              </Link>
            </div>
          ) : step === 1 ? (
            /* Step 1: Student Info */
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setStep(2)
              }}
              className="rounded-lg bg-pure-white p-5 border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] flex flex-col gap-4"
            >
              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-md text-light-on-surface">
                  Child&apos;s Name
                </span>
                <input
                  type="text"
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder="Enter student's full name"
                  className="w-full rounded-md border border-light-outline-variant bg-pure-white px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-royal-blue focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-md text-light-on-surface">Age / Grade</span>
                <input
                  type="text"
                  value={ageGrade}
                  onChange={(e) => setAgeGrade(e.target.value)}
                  placeholder="e.g., 7 years / 2nd Grade"
                  className="w-full rounded-md border border-light-outline-variant bg-pure-white px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-royal-blue focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-md text-light-on-surface">
                  Select Location
                </span>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full rounded-md border border-light-outline-variant bg-pure-white px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-royal-blue focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                >
                  <option value="ashburn">Ashburn – Best Brains</option>
                  <option value="chantilly">Chantilly – Chinmaya Mission</option>
                  <option value="online">Online</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-md text-light-on-surface">Parent Email</span>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined absolute left-3 text-light-outline text-[18px]"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <input
                    type="email"
                    value={parentEmail}
                    onChange={(e) => setParentEmail(e.target.value)}
                    placeholder="parent@email.com"
                    inputMode="email"
                    className="w-full rounded-md border border-light-outline-variant bg-pure-white pl-10 pr-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-royal-blue focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-md text-light-on-surface">Parent Phone</span>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined absolute left-3 text-light-outline text-[18px]"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <input
                    type="tel"
                    value={parentPhone}
                    onChange={(e) => setParentPhone(e.target.value)}
                    placeholder="(201) 673-2418"
                    inputMode="tel"
                    className="w-full rounded-md border border-light-outline-variant bg-pure-white pl-10 pr-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-royal-blue focus:ring-2 focus:ring-light-primary-container focus:outline-none tabular-nums"
                  />
                </div>
              </label>
            </form>
          ) : step === 2 ? (
            /* Step 2: Class Selection */
            <div className="rounded-lg bg-pure-white p-5 border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-body text-label-md text-light-on-surface">
                  Registration Type
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRegistrationType('trial')}
                    className={`rounded-md py-2.5 px-3 font-body text-label-md border transition-colors ${
                      registrationType === 'trial'
                        ? 'bg-light-primary-container border-royal-blue text-royal-blue'
                        : 'bg-pure-white border-light-outline-variant text-light-on-surface-variant'
                    }`}
                  >
                    Trial Class
                  </button>
                  <button
                    type="button"
                    onClick={() => setRegistrationType('enroll')}
                    className={`rounded-md py-2.5 px-3 font-body text-label-md border transition-colors ${
                      registrationType === 'enroll'
                        ? 'bg-light-primary-container border-royal-blue text-royal-blue'
                        : 'bg-pure-white border-light-outline-variant text-light-on-surface-variant'
                    }`}
                  >
                    Full Quarter
                  </button>
                </div>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-md text-light-on-surface">Select Course</span>
                <select
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  className="w-full rounded-md border border-light-outline-variant bg-pure-white px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-royal-blue focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                >
                  <option value="discoverer-robotics">
                    Discoverer Robotics (Ages 5–7 · $450/quarter)
                  </option>
                  <option value="explorer-robotics">
                    Explorer Robotics (Ages 8–10 · $480/quarter)
                  </option>
                  <option value="legoedu-challenger-robotics">
                    LegoEdu-Challenger Robotics (Ages 10–13 · $480/quarter)
                  </option>
                  <option value="vex-challenger-robotics">
                    VEX-Challenger Robotics (Ages 10–13 · Quarterly)
                  </option>
                  <option value="fll-challenge-workshops">
                    FLL Challenge Workshops (Ages 9–14 · Competition)
                  </option>
                  <option value="after-school-coding">
                    After-School Coding (Ages 6–11 · $175/6 sessions)
                  </option>
                  <option value="after-school-robotics">
                    After-School Robotics (Ages 6–11 · $175/6 sessions)
                  </option>
                </select>
              </label>
            </div>
          ) : (
            /* Step 3: Payment */
            <div className="rounded-lg bg-pure-white p-5 border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] flex flex-col gap-4">
              <h2 className="font-title text-title-md text-light-on-surface">Payment Summary</h2>
              <div className="rounded-md bg-light-surface-container-low p-3.5 flex flex-col gap-1.5 border border-light-outline-variant">
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Zelle ID: <strong className="text-light-on-surface">contactus@yantrabots.com</strong>
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {registrationType === 'trial'
                    ? 'No upfront payment required for trial class booking.'
                    : 'Submit quarterly tuition via Zelle to confirm enrollment.'}
                </p>
              </div>
            </div>
          )}
        </div>

        {!submitted && (
          <button
            type="button"
            onClick={() => {
              if (step < 3) {
                setStep((s) => (s + 1) as 1 | 2 | 3)
              } else {
                setSubmitted(true)
              }
            }}
            className="w-full inline-flex items-center justify-center rounded-md bg-vibrant-orange px-5 py-3.5 text-on-vibrant-orange shadow-sm transition-colors duration-state-change ease-state-change hover:opacity-95"
          >
            <span className="font-body text-label-lg">
              {step < 3 ? 'Next' : 'Complete Registration'}
            </span>
          </button>
        )}
      </main>
    </div>
  )
}

export default RegisterPage
