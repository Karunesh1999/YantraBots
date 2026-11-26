import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export const AchievementsPage: React.FC = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen max-w-[390px] mx-auto bg-light-surface flex flex-col">
      {/* Royal Blue Top App Bar with Back Arrow */}
      <header className="sticky top-0 z-20 bg-royal-blue text-light-on-primary px-4 py-3.5 flex items-center gap-3 shadow-sm">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-royal-blue-deep transition-colors duration-state-change shrink-0"
        >
          <span className="material-symbols-outlined text-[22px]">arrow_back</span>
        </button>
        <h1 className="font-headline text-headline-sm text-light-on-primary">
          Opportunities &amp; Achievements
        </h1>
      </header>

      <main className="flex-1 px-4 pt-5 pb-8 flex flex-col gap-5">
        {/* Featured Trophy Banner Card */}
        <section className="rounded-lg bg-royal-blue p-5 text-light-on-primary shadow-[0_6px_20px_rgba(30,64,175,0.22)] flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-md bg-royal-blue-deep flex items-center justify-center text-gold-accent shrink-0">
              <span
                className="material-symbols-outlined text-[28px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                emoji_events
              </span>
            </div>
            <span className="rounded-full bg-royal-blue-deep px-3 py-1 font-body text-label-sm text-gold-accent">
              Award Winner
            </span>
          </div>
          <h2 className="font-headline text-headline-sm text-light-on-primary text-balance">
            FLL Challenge 2026 — Innovation Project Award Winners (Division 2!)
          </h2>
          <p className="font-body text-body-md text-light-primary-container tabular-nums">
            Regional Tournament · Chantilly, VA (Nov 21, 2026)
          </p>
        </section>

        {/* Q2 Referral Rewards */}
        <section className="flex flex-col gap-2.5">
          <h2 className="font-headline text-headline-sm text-light-on-surface">
            Q2 Referral Rewards
          </h2>
          <Link
            to="/portal"
            className="rounded-lg bg-pure-white p-4 border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] flex items-center justify-between gap-3 transition-colors duration-state-change hover:bg-light-surface-container-low"
          >
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-md bg-light-secondary-container text-light-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  redeem
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <h3 className="font-title text-title-md text-light-on-surface">Refer a Friend</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Earn rewards for successful new student enrollments
                </p>
              </div>
            </div>
            <span
              className="material-symbols-outlined text-light-outline shrink-0"
              aria-hidden="true"
            >
              chevron_right
            </span>
          </Link>
        </section>

        {/* Upcoming Opportunities */}
        <section className="flex flex-col gap-2.5">
          <h2 className="font-headline text-headline-sm text-light-on-surface">
            Upcoming Opportunities
          </h2>
          <article className="rounded-lg bg-pure-white p-4 border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] flex flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-md bg-light-primary-container text-royal-blue flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    smart_toy
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-title-md text-light-on-surface text-balance">
                    Moorefield Station Elementary — Winter 2027 Robotics &amp; Coding
                  </h3>
                  <span className="self-start rounded-full bg-success-bg px-2.5 py-0.5 font-body text-label-sm text-success-text">
                    Registration Open
                  </span>
                </div>
              </div>
            </div>
            <Link
              to="/register"
              className="self-end inline-flex items-center justify-center rounded-md bg-vibrant-orange px-4 py-2 text-on-vibrant-orange font-body text-label-md transition-colors duration-state-change hover:opacity-95"
            >
              Register Now
            </Link>
          </article>
        </section>
      </main>
    </div>
  )
}

export default AchievementsPage
