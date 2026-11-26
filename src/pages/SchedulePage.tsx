import React, { useState } from 'react'
import BottomNav from '../components/BottomNav'

export const SchedulePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'weekly' | 'holidays'>('weekly')

  return (
    <div className="min-h-screen max-w-[390px] mx-auto bg-light-surface flex flex-col pb-24">
      {/* Royal Blue Top App Bar */}
      <header className="sticky top-0 z-20 bg-royal-blue text-light-on-primary px-4 py-3.5 shadow-sm">
        <h1 className="font-headline text-headline-sm text-light-on-primary">
          Schedule &amp; Holidays
        </h1>
      </header>

      <main className="flex-1 px-4 pt-4 flex flex-col gap-5">
        {/* Segmented Tab Bar */}
        <div
          role="tablist"
          aria-label="Schedule views"
          className="grid grid-cols-2 rounded-md bg-light-surface-container p-1 gap-1"
        >
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'weekly'}
            onClick={() => setActiveTab('weekly')}
            className={`rounded-sm py-2 px-3 transition-colors duration-state-change ease-state-change ${
              activeTab === 'weekly'
                ? 'bg-pure-white text-royal-blue shadow-sm'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            <span className="font-body text-label-lg">Weekly Schedule</span>
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'holidays'}
            onClick={() => setActiveTab('holidays')}
            className={`rounded-sm py-2 px-3 transition-colors duration-state-change ease-state-change ${
              activeTab === 'holidays'
                ? 'bg-pure-white text-royal-blue shadow-sm'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            <span className="font-body text-label-lg">Holidays</span>
          </button>
        </div>

        {activeTab === 'weekly' ? (
          <div role="tabpanel" className="flex flex-col gap-5">
            <section className="flex flex-col gap-3">
              <article className="rounded-lg bg-pure-white p-4 border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-md bg-light-primary-container text-royal-blue flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      schedule
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h2 className="font-title text-title-md text-light-on-surface">
                      Ashburn – Best Brains
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                      Fridays, 6:00–7:00 PM
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-success-bg px-2.5 py-1 font-body text-label-sm text-success-text">
                  Active
                </span>
              </article>

              <article className="rounded-lg bg-pure-white p-4 border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-md bg-light-primary-container text-royal-blue flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      schedule
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h2 className="font-title text-title-md text-light-on-surface">
                      Chantilly – Chinmaya Mission
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                      Sundays, 2:30–3:30 PM
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-success-bg px-2.5 py-1 font-body text-label-sm text-success-text">
                  Active
                </span>
              </article>
            </section>

            {/* Upcoming Closures */}
            <section className="flex flex-col gap-3">
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Upcoming Closures
              </h2>
              <div className="rounded-lg bg-pure-white border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] divide-y divide-light-outline-variant">
                <div className="p-4 flex items-center gap-3.5">
                  <div className="w-16 shrink-0 rounded-md bg-warning-bg px-2.5 py-1.5 text-center">
                    <span className="font-body text-label-md text-warning-text tabular-nums">
                      Nov 26
                    </span>
                  </div>
                  <span className="font-body text-body-md text-light-on-surface">Thanksgiving</span>
                </div>

                <div className="p-4 flex items-center gap-3.5">
                  <div className="w-16 shrink-0 rounded-md bg-warning-bg px-2.5 py-1.5 text-center">
                    <span className="font-body text-label-md text-warning-text tabular-nums">
                      Nov 27
                    </span>
                  </div>
                  <span className="font-body text-body-md text-light-on-surface">
                    Day after Thanksgiving
                  </span>
                </div>

                <div className="p-4 flex items-center gap-3.5">
                  <div className="w-16 shrink-0 rounded-md bg-warning-bg px-2.5 py-1.5 text-center">
                    <span className="font-body text-label-md text-warning-text tabular-nums">
                      Nov 29
                    </span>
                  </div>
                  <span className="font-body text-body-md text-light-on-surface">
                    Sunday after Thanksgiving Week
                  </span>
                </div>

                <div className="p-4 flex items-center gap-3.5">
                  <div className="w-24 shrink-0 rounded-md bg-light-primary-container px-2.5 py-1.5 text-center">
                    <span className="font-body text-label-sm text-light-on-primary-container tabular-nums">
                      Dec 18–Jan 8
                    </span>
                  </div>
                  <span className="font-body text-body-md text-light-on-surface">
                    Winter Break (LCPS Calendar)
                  </span>
                </div>
              </div>
            </section>
          </div>
        ) : (
          <div role="tabpanel" className="flex flex-col gap-3">
            <div className="rounded-lg bg-pure-white p-4 border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] flex flex-col gap-2">
              <div className="flex items-center gap-2 text-royal-blue">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  info
                </span>
                <h2 className="font-title text-title-md text-light-on-surface">
                  Academic Calendar Policy
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Yantra Robotics Academy follows the Loudoun County Public Schools (LCPS) holiday
                calendar for major breaks.
              </p>
            </div>

            <div className="rounded-lg bg-pure-white border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] divide-y divide-light-outline-variant">
              <div className="p-4 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-title text-title-md text-light-on-surface">
                    Thanksgiving Break
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    Nov 26 – Nov 29, 2026
                  </p>
                </div>
                <span className="rounded-full bg-warning-bg px-2.5 py-1 font-body text-label-sm text-warning-text">
                  Closed
                </span>
              </div>
              <div className="p-4 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-title text-title-md text-light-on-surface">
                    Winter Break (LCPS)
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    Dec 18, 2026 – Jan 8, 2027
                  </p>
                </div>
                <span className="rounded-full bg-light-primary-container px-2.5 py-1 font-body text-label-sm text-light-on-primary-container">
                  Upcoming
                </span>
              </div>
            </div>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  )
}

export default SchedulePage
