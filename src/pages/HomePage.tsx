import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import BottomNav from '../components/BottomNav'
import afterSchoolCodingImg from '../assets/stitch/home_screen_1.png'

const PROFILE_AVATAR =
  'https://lh3.googleusercontent.com/aida/ALJJyrAz3bnAeAzWZVV2tlWZJGfuJQ9umamYqfdijG-3NYD8VMQv_Rl5q6ntgEcAa2_3TecQvXs4Qezx700tt18etOXQk_nMzbse_niaP9OJDYSARR0xEK8UQeRej9U5LdSWjgHQ1kNLVF0QVu8nKMDgksiQpLg-HsaISkADimEcPMdXQ_5PjQNqJFzCuUn1kCWcBlkKrDddVaXyKXwCG1JclnLagIIzBdAo7qECFRWu-RKRRmk7inHp'

const ROBOTICS_IMG =
  'https://lh3.googleusercontent.com/aida/ALJJyrAR4sTlFuoQNU2q6UG02IECbsa2c0OtcrzEpmRavQHIej0jLde-PCErUvNxFpEx2sAa4cIFEfhN-_PQQ80Z4F-dVVqERLEGzQpGmc9t6VWpbtUAOVIbnwXuL3Mesv_2ZgvV8t4u4DKYS6YoFxSGi22-XAcWsoM6Sme5YrvlEr-6F9bFyAqPTQwTaS4scIs1OKoS65EoOGrS5LHQhw3AijZlot1Hf77P55DlpNuR_RB2GgcUehBIL0cnBZs'

const DISCOVERER_IMG =
  'https://lh3.googleusercontent.com/aida/ALJJyrA38D1c-uN7SzKOcLbe4te2M6D5H66RmIZOeyf2bBlAv1Owda1qlgtkHsh_U47jFG9EX7pe-zaGaHym4p9eVbLBNQgP2fWbnoE49-_6Sgd8YcCAb8fkDmFsVzg4V-Ovw1gx1IpFEfaG_n5MhihYL_NZ7fP8apM-cNgXJGWQzXqZYzh4Jnk5N1RqCeMh5oX8gAofcbdhlnczbfMbor4wx4B3Fl4vMYgJz8HPkcX5RoYweWpdFobELBLIJ1eeqg'

export const HomePage: React.FC = () => {
  const [showNotifications, setShowNotifications] = useState(false)

  return (
    <div className="min-h-screen max-w-[390px] mx-auto bg-light-surface flex flex-col pb-24">
      {/* Top App Bar */}
      <header className="sticky top-0 z-20 bg-light-surface border-b border-light-outline-variant px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-md bg-royal-blue flex items-center justify-center text-light-on-primary shadow-sm">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="5" y="7" width="14" height="11" rx="3" stroke="currentColor" strokeWidth="2" />
              <circle cx="9.5" cy="12.5" r="1.5" fill="currentColor" />
              <circle cx="14.5" cy="12.5" r="1.5" fill="currentColor" />
              <path d="M12 3V7M8 3H16" stroke="#F97316" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <span className="font-headline text-title-md text-royal-blue block leading-none">
              Yantra
            </span>
            <span className="font-body text-label-sm text-light-on-surface-variant">
              Robotics Academy
            </span>
          </div>
        </div>

        <div className="relative flex items-center gap-2">
          <button
            type="button"
            aria-label="Notifications"
            aria-expanded={showNotifications}
            onClick={() => setShowNotifications((prev) => !prev)}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-pure-white text-light-on-surface border border-light-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low"
          >
            <span className="material-symbols-outlined text-[20px]">notifications</span>
            <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-vibrant-orange" />
          </button>
          <Link
            to="/portal"
            aria-label="User Profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-light-primary-container text-royal-blue border border-light-outline-variant overflow-hidden"
          >
            <img src={PROFILE_AVATAR} alt="Kavya profile" className="h-full w-full object-cover" />
          </Link>

          {showNotifications && (
            <div className="absolute right-0 top-12 w-72 rounded-lg bg-pure-white border border-light-outline-variant shadow-lg p-3 z-30 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-title text-label-lg text-light-on-surface">Notifications</span>
                <button
                  type="button"
                  onClick={() => setShowNotifications(false)}
                  className="text-label-sm text-royal-blue font-body"
                >
                  Close
                </button>
              </div>
              <Link
                to="/portal"
                onClick={() => setShowNotifications(false)}
                className="rounded-md bg-light-surface-container-low p-2.5 text-left hover:bg-light-primary-container/40 transition-colors"
              >
                <p className="font-body text-label-md text-light-on-surface">Q2 Tuition Due</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Submit via Zelle to avoid the $15 late fee.
                </p>
              </Link>
              <Link
                to="/schedule"
                onClick={() => setShowNotifications(false)}
                className="rounded-md bg-light-surface-container-low p-2.5 text-left hover:bg-light-primary-container/40 transition-colors"
              >
                <p className="font-body text-label-md text-light-on-surface">Thanksgiving Break</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  No classes Nov 26–29.
                </p>
              </Link>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 px-4 pt-4 flex flex-col gap-5">
        {/* Hero Banner Card */}
        <section className="rounded-lg bg-gradient-to-br from-royal-blue to-royal-blue-deep p-5 text-light-on-primary shadow-[0_6px_20px_rgba(30,64,175,0.22)] flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <h1 className="font-headline text-headline-md text-light-on-primary text-balance">
              Yantra Robotics Academy
            </h1>
            <p className="font-body text-body-md text-light-primary-container text-pretty">
              Robotics &amp; STEM for Pre-K to Middle School
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <Link
              to="/register"
              className="inline-flex items-center justify-center rounded-md bg-vibrant-orange px-3 py-2.5 text-on-vibrant-orange shadow-sm transition-colors duration-state-change ease-state-change hover:opacity-95"
            >
              <span className="font-body text-label-lg">Register Now</span>
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center justify-center rounded-md border border-vibrant-orange bg-pure-white px-3 py-2.5 text-light-secondary transition-colors duration-state-change ease-state-change hover:bg-light-secondary-container"
            >
              <span className="font-body text-label-lg">Try a Trial Class</span>
            </Link>
          </div>

          <div className="flex justify-center pt-0.5">
            <Link
              to="/portal"
              className="inline-flex items-center gap-1.5 text-light-primary-container hover:text-light-on-primary transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                login
              </span>
              <span className="font-body text-label-md underline underline-offset-4">
                Parent Login
              </span>
            </Link>
          </div>
        </section>

        {/* Alert Strip */}
        <Link
          to="/schedule"
          className="w-full flex items-center justify-between gap-2 rounded-full bg-warning-bg px-3.5 py-2.5 text-warning-text border border-gold-accent/40"
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
              event_busy
            </span>
            <span className="font-body text-label-md tabular-nums truncate">
              Upcoming: Nov 26–29 Thanksgiving Break
            </span>
          </div>
          <span className="font-body text-label-sm shrink-0 underline underline-offset-2">
            View All
          </span>
        </Link>

        {/* Announcements Carousel */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-sm text-light-on-surface">Announcements</h2>
            <Link to="/achievements" className="font-body text-label-md text-royal-blue">
              Achievements
            </Link>
          </div>

          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4">
            <article className="shrink-0 w-64 rounded-lg bg-pure-white p-4 border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] flex flex-col justify-between gap-3">
              <div className="flex flex-col gap-2">
                <span className="self-start rounded-full bg-light-secondary-container px-2.5 py-0.5 font-body text-label-sm text-light-on-secondary-container">
                  Update
                </span>
                <h3 className="font-title text-title-md text-light-on-surface">
                  Q2 Fee Payment Reminder (Dec–Feb)
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Submit Q2 tuition via Zelle by Nov 22 to avoid the $15 late fee.
                </p>
              </div>
              <Link
                to="/portal"
                className="inline-flex items-center gap-1 font-body text-label-md text-royal-blue"
              >
                Read more{' '}
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </article>

            <article className="shrink-0 w-64 rounded-lg bg-pure-white p-4 border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] flex flex-col justify-between gap-3">
              <div className="flex flex-col gap-2">
                <span className="self-start rounded-full bg-warning-bg px-2.5 py-0.5 font-body text-label-sm text-warning-text">
                  Holiday
                </span>
                <h3 className="font-title text-title-md text-light-on-surface">
                  Thanksgiving &amp; Winter Break Schedule
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  No classes Nov 26–29. Winter Break follows the LCPS calendar Dec 18–Jan 8.
                </p>
              </div>
              <Link
                to="/schedule"
                className="inline-flex items-center gap-1 font-body text-label-md text-royal-blue"
              >
                Read more{' '}
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </article>

            <article className="shrink-0 w-64 rounded-lg bg-pure-white p-4 border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] flex flex-col justify-between gap-3">
              <div className="flex flex-col gap-2">
                <span className="self-start rounded-full bg-light-primary-container px-2.5 py-0.5 font-body text-label-sm text-light-on-primary-container">
                  Update
                </span>
                <h3 className="font-title text-title-md text-light-on-surface">
                  FLL Challenge 2026 Award Winners!
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Our Division 2 team won the Innovation Project Award in Chantilly.
                </p>
              </div>
              <Link
                to="/achievements"
                className="inline-flex items-center gap-1 font-body text-label-md text-royal-blue"
              >
                Read more{' '}
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </article>
          </div>
        </section>

        {/* Popular Courses Section */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              Popular Courses
            </h2>
            <Link to="/courses" className="font-body text-label-md text-royal-blue">
              See all
            </Link>
          </div>

          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4">
            <Link
              to="/courses"
              className="shrink-0 w-56 rounded-lg bg-pure-white border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] overflow-hidden flex flex-col"
            >
              <img
                src={afterSchoolCodingImg}
                alt="After-School Coding"
                className="w-full h-28 object-cover"
              />
              <div className="p-3.5 flex flex-col gap-1.5 flex-1 justify-between">
                <div>
                  <h3 className="font-title text-title-md text-light-on-surface">
                    After-School Coding
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Ages 6–11 · Grades 2nd–5th
                  </p>
                </div>
                <p className="font-body text-label-lg text-royal-blue tabular-nums pt-1">$175</p>
              </div>
            </Link>

            <Link
              to="/courses"
              className="shrink-0 w-56 rounded-lg bg-pure-white border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] overflow-hidden flex flex-col"
            >
              <img
                src={ROBOTICS_IMG}
                alt="After-School Robotics"
                className="w-full h-28 object-cover"
              />
              <div className="p-3.5 flex flex-col gap-1.5 flex-1 justify-between">
                <div>
                  <h3 className="font-title text-title-md text-light-on-surface">
                    After-School Robotics
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Ages 6–11 · Grades 2nd–5th
                  </p>
                </div>
                <p className="font-body text-label-lg text-royal-blue tabular-nums pt-1">$175</p>
              </div>
            </Link>

            <Link
              to="/courses"
              className="shrink-0 w-56 rounded-lg bg-pure-white border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] overflow-hidden flex flex-col"
            >
              <img
                src={DISCOVERER_IMG}
                alt="Discoverer Robotics"
                className="w-full h-28 object-cover"
              />
              <div className="p-3.5 flex flex-col gap-1.5 flex-1 justify-between">
                <div>
                  <h3 className="font-title text-title-md text-light-on-surface">
                    Discoverer Robotics
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Ages 5–7 · Pre-K–3rd
                  </p>
                </div>
                <p className="font-body text-label-lg text-royal-blue tabular-nums pt-1">
                  $450/quarter
                </p>
              </div>
            </Link>
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  )
}

export default HomePage
