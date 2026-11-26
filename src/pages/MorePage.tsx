import React from 'react'
import { Link } from 'react-router-dom'
import BottomNav from '../components/BottomNav'

export const MorePage: React.FC = () => {
  return (
    <div className="min-h-screen max-w-[390px] mx-auto bg-light-surface flex flex-col pb-24">
      {/* Royal Blue Top App Bar */}
      <header className="sticky top-0 z-20 bg-royal-blue text-light-on-primary px-4 py-3.5 shadow-sm">
        <h1 className="font-headline text-headline-sm text-light-on-primary">
          Locations &amp; Contact
        </h1>
      </header>

      <main className="flex-1 px-4 pt-4 flex flex-col gap-4">
        {/* Location Cards */}
        <section className="flex flex-col gap-3">
          <article className="rounded-lg bg-pure-white p-4 border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <span
                className="material-symbols-outlined text-light-error text-[22px] shrink-0"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                location_on
              </span>
              <div className="flex flex-col gap-0.5">
                <h2 className="font-title text-title-md text-light-on-surface">
                  Ashburn – Best Brains
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  44031 Pipeline Plaza, Ste 205, Ashburn, VA
                </p>
              </div>
            </div>
            <div className="flex justify-end">
              <a
                href="https://maps.google.com/?q=44031+Pipeline+Plaza+Ste+205+Ashburn+VA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md bg-vibrant-orange px-3 py-1.5 text-on-vibrant-orange font-body text-label-md transition-colors duration-state-change hover:opacity-95"
              >
                Open in Maps
              </a>
            </div>
          </article>

          <article className="rounded-lg bg-pure-white p-4 border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <span
                className="material-symbols-outlined text-light-error text-[22px] shrink-0"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                location_on
              </span>
              <div className="flex flex-col gap-0.5">
                <h2 className="font-title text-title-md text-light-on-surface">
                  Chantilly – Chinmaya Mission
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  4350 Blue Spring Dr, Room No.1, Chantilly, VA
                </p>
              </div>
            </div>
            <div className="flex justify-end">
              <a
                href="https://maps.google.com/?q=4350+Blue+Spring+Dr+Chantilly+VA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md bg-vibrant-orange px-3 py-1.5 text-on-vibrant-orange font-body text-label-md transition-colors duration-state-change hover:opacity-95"
              >
                Open in Maps
              </a>
            </div>
          </article>

          <article className="rounded-lg bg-pure-white p-4 border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <span
                className="material-symbols-outlined text-light-error text-[22px] shrink-0"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                location_on
              </span>
              <div className="flex flex-col gap-0.5">
                <h2 className="font-title text-title-md text-light-on-surface">Ashburn – HQ</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  23026 Sunbury Street, Ashburn, VA
                </p>
              </div>
            </div>
            <div className="flex justify-end">
              <a
                href="https://maps.google.com/?q=23026+Sunbury+Street+Ashburn+VA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md bg-vibrant-orange px-3 py-1.5 text-on-vibrant-orange font-body text-label-md transition-colors duration-state-change hover:opacity-95"
              >
                Open in Maps
              </a>
            </div>
          </article>
        </section>

        {/* Royal Blue Contact Us Card */}
        <section className="rounded-lg bg-royal-blue p-4 text-light-on-primary shadow-[0_4px_14px_rgba(30,64,175,0.18)] flex flex-col gap-3">
          <h2 className="font-headline text-headline-sm text-light-on-primary">Contact Us</h2>
          <div className="grid grid-cols-1 gap-2.5">
            <a
              href="mailto:contactus@yantrabots.com"
              className="flex items-center gap-3 rounded-md bg-royal-blue-deep/70 p-2.5 hover:bg-royal-blue-deep transition-colors duration-state-change"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-vibrant-orange text-on-vibrant-orange shrink-0">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  mail
                </span>
              </span>
              <span className="font-body text-body-md text-light-on-primary truncate">
                contactus@yantrabots.com
              </span>
            </a>

            <a
              href="tel:2016732418"
              className="flex items-center gap-3 rounded-md bg-royal-blue-deep/70 p-2.5 hover:bg-royal-blue-deep transition-colors duration-state-change"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-vibrant-orange text-on-vibrant-orange shrink-0">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  call
                </span>
              </span>
              <span className="font-body text-body-md text-light-on-primary tabular-nums">
                201-673-2418
              </span>
            </a>
          </div>
        </section>

        {/* Clean List of Links */}
        <section className="rounded-lg bg-pure-white border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] divide-y divide-light-outline-variant">
          <Link
            to="/schedule"
            className="px-4 py-3.5 flex items-center justify-between hover:bg-light-surface-container-low transition-colors duration-state-change"
          >
            <span className="font-body text-body-md text-light-on-surface">Academic Calendar</span>
            <span
              className="material-symbols-outlined text-light-outline text-[20px]"
              aria-hidden="true"
            >
              chevron_right
            </span>
          </Link>
          <Link
            to="/achievements"
            className="px-4 py-3.5 flex items-center justify-between hover:bg-light-surface-container-low transition-colors duration-state-change"
          >
            <span className="font-body text-body-md text-light-on-surface">
              About Us (Carnegie Mellon Trained Instructors)
            </span>
            <span
              className="material-symbols-outlined text-light-outline text-[20px]"
              aria-hidden="true"
            >
              chevron_right
            </span>
          </Link>
          <a
            href="#terms"
            className="px-4 py-3.5 flex items-center justify-between hover:bg-light-surface-container-low transition-colors duration-state-change"
          >
            <span className="font-body text-body-md text-light-on-surface">
              Terms &amp; Conditions
            </span>
            <span
              className="material-symbols-outlined text-light-outline text-[20px]"
              aria-hidden="true"
            >
              chevron_right
            </span>
          </a>
          <a
            href="#privacy"
            className="px-4 py-3.5 flex items-center justify-between hover:bg-light-surface-container-low transition-colors duration-state-change"
          >
            <span className="font-body text-body-md text-light-on-surface">Privacy Policy</span>
            <span
              className="material-symbols-outlined text-light-outline text-[20px]"
              aria-hidden="true"
            >
              chevron_right
            </span>
          </a>
        </section>
      </main>

      <BottomNav />
    </div>
  )
}

export default MorePage
