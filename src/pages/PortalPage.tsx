import React, { useState, useRef } from 'react'
import BottomNav from '../components/BottomNav'
import kavyaAvatar from '../assets/stitch/parent_portal_3.png'

export const PortalPage: React.FC = () => {
  const [copied, setCopied] = useState(false)
  const [receiptName, setReceiptName] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleCopyZelle = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('contactus@yantrabots.com').catch(() => {})
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setReceiptName(file.name)
    }
  }

  return (
    <div className="min-h-screen max-w-[390px] mx-auto bg-light-surface flex flex-col pb-24">
      {/* Royal Blue Top Header with Student Avatar */}
      <header className="bg-royal-blue text-light-on-primary px-4 pt-4 pb-5 rounded-b-lg shadow-sm flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h1 className="font-headline text-headline-sm text-light-on-primary">Parent Portal</h1>
          <span className="rounded-full bg-royal-blue-deep px-3 py-1 font-body text-label-sm text-light-primary-container">
            Q2 Active
          </span>
        </div>

        <div className="flex items-center gap-3">
          <img
            src={kavyaAvatar}
            alt="Kavya avatar"
            className="h-14 w-14 rounded-full object-cover border-2 border-pure-white shrink-0"
          />
          <div className="flex flex-col gap-0.5">
            <h2 className="font-headline text-headline-sm text-light-on-primary">
              Kavya&apos;s Portal
            </h2>
            <p className="font-body text-body-md text-light-primary-container">
              Discoverer Robotics · Ashburn Fridays
            </p>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 pt-5 flex flex-col gap-4">
        {/* Main Q2 Fee Payment Card */}
        <section className="rounded-lg bg-pure-white p-4 border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] flex flex-col gap-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="font-title text-title-md text-light-on-surface">
                Q2 Fee Payment (Dec – Feb)
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                Quarterly Tuition · $450.00
              </p>
            </div>
            <span
              className={`rounded-full px-2.5 py-1 font-body text-label-sm ${
                receiptName ? 'bg-success-bg text-success-text' : 'bg-warning-bg text-warning-text'
              }`}
            >
              {receiptName ? 'Submitted' : 'Due'}
            </span>
          </div>

          {/* Red Late Fee Note */}
          <div className="flex items-center gap-2 rounded-md bg-danger-bg px-3 py-2 text-danger-text">
            <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
              error
            </span>
            <span className="font-body text-label-md tabular-nums">
              $15 Late Fee after Nov 22
            </span>
          </div>

          {/* Payment Status Progress Bar */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-body text-label-sm text-light-on-surface-variant">
                Payment Status
              </span>
              <span className="font-body text-label-sm text-royal-blue tabular-nums">
                {receiptName ? 'Step 2 of 2 · Receipt Uploaded' : 'Step 1 of 2 · Awaiting Receipt'}
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden">
              <div
                className={`h-full rounded-full bg-royal-blue transition-all duration-300 ${
                  receiptName ? 'w-full' : 'w-1/2'
                }`}
              />
            </div>
          </div>

          {/* Zelle ID Copy Box */}
          <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant px-3.5 py-2.5 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <span className="font-body text-label-sm text-light-on-surface-variant block">
                Zelle ID
              </span>
              <span className="font-body text-label-lg text-light-on-surface truncate block">
                contactus@yantrabots.com
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopyZelle}
              aria-label="Copy Zelle ID"
              className="inline-flex items-center gap-1 rounded-sm bg-pure-white border border-light-outline-variant px-2.5 py-1.5 text-royal-blue hover:bg-light-primary-container transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                content_copy
              </span>
              <span className="font-body text-label-sm">{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,.pdf"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-vibrant-orange px-4 py-3 text-on-vibrant-orange shadow-sm transition-colors duration-state-change hover:opacity-95"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              upload_file
            </span>
            <span className="font-body text-label-lg truncate">
              {receiptName ? `Uploaded: ${receiptName}` : 'Upload Zelle Receipt'}
            </span>
          </button>
        </section>

        {/* Quick Action Cards */}
        <section className="flex flex-col gap-3">
          <article className="rounded-lg bg-pure-white p-4 border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-md bg-light-primary-container text-royal-blue flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  flight_takeoff
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-light-on-surface">
                  December Break Notification
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Let us know your family&apos;s travel dates so we can plan December class
                  attendance.
                </p>
              </div>
            </div>
            <a
              href="mailto:contactus@yantrabots.com?subject=December%20Break%20Notification"
              className="self-start inline-flex items-center gap-1.5 rounded-md border border-royal-blue px-3.5 py-2 text-royal-blue hover:bg-light-primary-container transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                mail
              </span>
              <span className="font-body text-label-md">Notify via Email</span>
            </a>
          </article>

          <article className="rounded-lg bg-pure-white p-4 border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] flex items-start gap-3">
            <div className="h-10 w-10 rounded-md bg-light-secondary-container text-light-secondary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                event_repeat
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-title text-title-md text-light-on-surface">
                Makeup Class Policy
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Students may attend a makeup session at Ashburn or Chantilly within the same
                quarter with prior email notice.
              </p>
            </div>
          </article>
        </section>
      </main>

      <BottomNav />
    </div>
  )
}

export default PortalPage
