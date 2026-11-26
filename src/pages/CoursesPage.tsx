import React, { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import BottomNav from '../components/BottomNav'
import afterSchoolCodingImg from '../assets/stitch/our_courses_2.png'

const ROBOTICS_IMG =
  'https://lh3.googleusercontent.com/aida/ALJJyrAR4sTlFuoQNU2q6UG02IECbsa2c0OtcrzEpmRavQHIej0jLde-PCErUvNxFpEx2sAa4cIFEfhN-_PQQ80Z4F-dVVqERLEGzQpGmc9t6VWpbtUAOVIbnwXuL3Mesv_2ZgvV8t4u4DKYS6YoFxSGi22-XAcWsoM6Sme5YrvlEr-6F9bFyAqPTQwTaS4scIs1OKoS65EoOGrS5LHQhw3AijZlot1Hf77P55DlpNuR_RB2GgcUehBIL0cnBZs'

const DISCOVERER_IMG =
  'https://lh3.googleusercontent.com/aida/ALJJyrA38D1c-uN7SzKOcLbe4te2M6D5H66RmIZOeyf2bBlAv1Owda1qlgtkHsh_U47jFG9EX7pe-zaGaHym4p9eVbLBNQgP2fWbnoE49-_6Sgd8YcCAb8fkDmFsVzg4V-Ovw1gx1IpFEfaG_n5MhihYL_NZ7fP8apM-cNgXJGWQzXqZYzh4Jnk5N1RqCeMh5oX8gAofcbdhlnczbfMbor4wx4B3Fl4vMYgJz8HPkcX5RoYweWpdFobELBLIJ1eeqg'

interface Course {
  id: string
  title: string
  ageGrade: string
  price: string
  priceToken: 'label-lg' | 'label-md'
  badge: string
  badgeClass: string
  tags: string[]
  image: string
  alt: string
}

const COURSES: Course[] = [
  {
    id: 'after-school-coding',
    title: 'After-School Coding',
    ageGrade: 'Ages 6–11 · Grades 2nd–5th',
    price: '$175 / 6 sessions',
    priceToken: 'label-lg',
    badge: 'Coding',
    badgeClass: 'bg-royal-blue text-light-on-primary',
    tags: ['coding', 'after-school'],
    image: afterSchoolCodingImg,
    alt: 'After-School Coding illustration',
  },
  {
    id: 'after-school-robotics',
    title: 'After-School Robotics',
    ageGrade: 'Ages 6–11 · Grades 2nd–5th',
    price: '$175 / 6 sessions',
    priceToken: 'label-lg',
    badge: 'Robotics',
    badgeClass: 'bg-royal-blue text-light-on-primary',
    tags: ['robotics', 'after-school'],
    image: ROBOTICS_IMG,
    alt: 'After-School Robotics illustration',
  },
  {
    id: 'discoverer-robotics',
    title: 'Discoverer Robotics',
    ageGrade: 'Ages 5–7 · Grades Pre-K–3rd',
    price: '$450 / quarter (+ $100 yearly fee)',
    priceToken: 'label-md',
    badge: 'Beginner',
    badgeClass: 'bg-light-secondary-container text-light-on-secondary-container',
    tags: ['beginner', 'robotics'],
    image: DISCOVERER_IMG,
    alt: 'Discoverer Robotics illustration',
  },
]

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'beginner', label: 'Beginner' },
  { id: 'robotics', label: 'Robotics' },
  { id: 'coding', label: 'Coding' },
  { id: 'after-school', label: 'After-School' },
]

export const CoursesPage: React.FC = () => {
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')
  const searchInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus()
    }
  }, [searchOpen])

  const filteredCourses = COURSES.filter((course) => {
    const matchesFilter = activeFilter === 'all' || course.tags.includes(activeFilter)
    const q = searchQuery.toLowerCase().trim()
    const matchesQuery =
      !q ||
      course.title.toLowerCase().includes(q) ||
      course.ageGrade.toLowerCase().includes(q) ||
      course.badge.toLowerCase().includes(q)
    return matchesFilter && matchesQuery
  })

  return (
    <div className="min-h-screen max-w-[390px] mx-auto bg-light-surface flex flex-col pb-24">
      {/* Royal Blue Top Header */}
      <header className="sticky top-0 z-20 bg-royal-blue text-light-on-primary px-4 py-3.5 flex items-center justify-between shadow-sm">
        <h1 className="font-headline text-headline-sm text-light-on-primary">Our Courses</h1>
        <button
          type="button"
          aria-label="Search courses"
          aria-expanded={searchOpen}
          onClick={() => setSearchOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-royal-blue-deep/60 text-light-on-primary transition-colors duration-state-change hover:bg-royal-blue-deep"
        >
          <span className="material-symbols-outlined text-[20px]">search</span>
        </button>
      </header>

      {/* Collapsible Search Bar */}
      {searchOpen && (
        <div className="px-4 pt-3">
          <div className="relative flex items-center">
            <span
              className="material-symbols-outlined absolute left-3 text-light-outline text-[18px]"
              aria-hidden="true"
            >
              search
            </span>
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search robotics, coding, ages..."
              className="w-full rounded-md border border-light-outline-variant bg-pure-white pl-10 pr-3.5 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-royal-blue focus:ring-2 focus:ring-light-primary-container focus:outline-none"
            />
          </div>
        </div>
      )}

      <main className="flex-1 px-4 pt-4 flex flex-col gap-4">
        {/* Horizontal Filter Chips */}
        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1"
          role="group"
          aria-label="Course categories"
        >
          {FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.id
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(filter.id)}
                className={`shrink-0 inline-flex items-center rounded-full px-4 py-2 transition-colors duration-state-change ease-state-change ${
                  isSelected
                    ? 'bg-royal-blue text-light-on-primary'
                    : 'bg-pure-white border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low'
                }`}
              >
                <span className="font-body text-label-md">{filter.label}</span>
              </button>
            )
          })}
        </div>

        {/* Course Cards List */}
        <div className="grid grid-cols-1 gap-4">
          {filteredCourses.length === 0 ? (
            <div className="rounded-lg bg-pure-white p-6 border border-light-outline-variant text-center flex flex-col gap-2">
              <p className="font-title text-title-md text-light-on-surface">No courses found</p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Try clearing your search or selecting another category.
              </p>
            </div>
          ) : (
            filteredCourses.map((course) => (
              <article
                key={course.id}
                className="rounded-lg bg-pure-white border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] overflow-hidden flex flex-col"
              >
                <div className="relative">
                  <img src={course.image} alt={course.alt} className="w-full h-36 object-cover" />
                  <span
                    className={`absolute top-3 left-3 rounded-full px-3 py-1 font-body text-label-sm ${course.badgeClass}`}
                  >
                    {course.badge}
                  </span>
                </div>
                <div className="p-4 flex flex-col gap-3">
                  <div className="flex flex-col gap-1">
                    <h2 className="font-title text-title-md text-light-on-surface">
                      {course.title}
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {course.ageGrade}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-light-outline-variant">
                    <div className="rounded-md bg-light-primary-container px-3 py-1.5">
                      <span
                        className={`font-body text-light-on-primary-container tabular-nums ${
                          course.priceToken === 'label-lg' ? 'text-label-lg' : 'text-label-md'
                        }`}
                      >
                        {course.price}
                      </span>
                    </div>
                    <Link
                      to="/register"
                      className="shrink-0 inline-flex items-center justify-center rounded-md bg-vibrant-orange px-4 py-2 text-on-vibrant-orange font-body text-label-md transition-colors duration-state-change hover:opacity-95"
                    >
                      Enroll
                    </Link>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </main>

      <BottomNav />
    </div>
  )
}

export default CoursesPage
