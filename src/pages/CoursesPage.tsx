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
  minAge: number
  maxAge: number
  grades: string[]
  skillLevel: 'Beginner' | 'Intermediate' | 'Advanced' | 'Competition'
  platformList: string[]
  platforms: string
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
    minAge: 6,
    maxAge: 11,
    grades: ['1st-2nd', '3rd-5th'],
    skillLevel: 'Beginner',
    platformList: ['Scratch / Blockly'],
    platforms: 'Partner School Sessions · 1 hr/session',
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
    minAge: 6,
    maxAge: 11,
    grades: ['1st-2nd', '3rd-5th'],
    skillLevel: 'Beginner',
    platformList: ['LEGO SPIKE Essential', 'LEGO WeDo 2.0 / EV3'],
    platforms: 'Partner School Sessions · 1 hr/session',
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
    minAge: 5,
    maxAge: 7,
    grades: ['prek-k', '1st-2nd', '3rd-5th'],
    skillLevel: 'Beginner',
    platformList: ['LEGO SPIKE Essential', 'LEGO WeDo 2.0 / EV3'],
    platforms: 'SPIKE Essential, WeDo 2.0, Ozobot Evo, Dash & Dot',
    price: '$450 / quarter (+ $100 yearly fee)',
    priceToken: 'label-md',
    badge: 'Beginner',
    badgeClass: 'bg-light-secondary-container text-light-on-secondary-container',
    tags: ['beginner', 'robotics'],
    image: DISCOVERER_IMG,
    alt: 'Discoverer Robotics illustration',
  },
  {
    id: 'explorer-robotics',
    title: 'Explorer Robotics',
    ageGrade: 'Ages 8–10 · Elementary',
    minAge: 8,
    maxAge: 10,
    grades: ['1st-2nd', '3rd-5th'],
    skillLevel: 'Intermediate',
    platformList: [
      'LEGO SPIKE Essential',
      'LEGO SPIKE Prime',
      'LEGO WeDo 2.0 / EV3',
      'VEX IQ / VEX Code',
      'Scratch / Blockly',
    ],
    platforms: 'Blockly, Scratch, VEX Code, LEGO SPIKE Prime & EV3',
    price: '$480 / quarter (+ $100 yearly fee)',
    priceToken: 'label-md',
    badge: 'Robotics',
    badgeClass: 'bg-royal-blue text-light-on-primary',
    tags: ['robotics', 'coding'],
    image: ROBOTICS_IMG,
    alt: 'Explorer Robotics illustration',
  },
  {
    id: 'legoedu-challenger-robotics',
    title: 'LegoEdu-Challenger Robotics',
    ageGrade: 'Ages 10–13 · Elementary to Middle',
    minAge: 10,
    maxAge: 13,
    grades: ['3rd-5th', '6th-8th'],
    skillLevel: 'Advanced',
    platformList: ['LEGO SPIKE Prime', 'Python'],
    platforms: 'LEGO SPIKE Prime, Computer Science & AI, Python',
    price: '$480 / quarter (+ $100 yearly fee)',
    priceToken: 'label-md',
    badge: 'Advanced',
    badgeClass: 'bg-royal-blue-deep text-light-on-primary',
    tags: ['robotics', 'coding', 'advanced'],
    image: afterSchoolCodingImg,
    alt: 'LegoEdu-Challenger Robotics illustration',
  },
  {
    id: 'vex-challenger-robotics',
    title: 'VEX-Challenger Robotics',
    ageGrade: 'Ages 10–13 · Elementary to Middle',
    minAge: 10,
    maxAge: 13,
    grades: ['3rd-5th', '6th-8th'],
    skillLevel: 'Advanced',
    platformList: ['VEX IQ / VEX Code'],
    platforms: 'VEX IQ, VEX Code, VEX CODE VR',
    price: 'Quarterly Program · Term Pricing',
    priceToken: 'label-md',
    badge: 'Advanced',
    badgeClass: 'bg-royal-blue-deep text-light-on-primary',
    tags: ['robotics', 'coding', 'advanced'],
    image: DISCOVERER_IMG,
    alt: 'VEX-Challenger Robotics illustration',
  },
  {
    id: 'fll-challenge-workshops',
    title: 'FLL Challenge Workshops',
    ageGrade: 'Ages 9–14 · Competition Prep',
    minAge: 9,
    maxAge: 14,
    grades: ['3rd-5th', '6th-8th'],
    skillLevel: 'Competition',
    platformList: ['LEGO SPIKE Essential', 'Python'],
    platforms: 'LEGO SPIKE Essential, Python, Robot Game & Regional Prep',
    price: 'Season / Workshop Inquiry',
    priceToken: 'label-md',
    badge: 'Competition',
    badgeClass: 'bg-warning-bg text-warning-text',
    tags: ['robotics', 'competition'],
    image: ROBOTICS_IMG,
    alt: 'FLL Challenge Workshops illustration',
  },
]

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'robotics', label: 'Robotics' },
  { id: 'coding', label: 'Coding' },
  { id: 'competition', label: 'Competition' },
  { id: 'camp', label: 'Camp' },
]

export const CoursesPage: React.FC = () => {
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')

  const [filtersOpen, setFiltersOpen] = useState(false)
  const [childAge, setChildAge] = useState('')
  const [gradeLevel, setGradeLevel] = useState('any')
  const [skillLevel, setSkillLevel] = useState('any')
  const [platform, setPlatform] = useState('any')

  const searchInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus()
    }
  }, [searchOpen])

  const activeFilterCount =
    (childAge.trim() ? 1 : 0) +
    (gradeLevel !== 'any' ? 1 : 0) +
    (skillLevel !== 'any' ? 1 : 0) +
    (platform !== 'any' ? 1 : 0)

  const resetDetailedFilters = () => {
    setChildAge('')
    setGradeLevel('any')
    setSkillLevel('any')
    setPlatform('any')
  }

  const filteredCourses = COURSES.filter((course) => {
    const matchesFilter = activeFilter === 'all' || course.tags.includes(activeFilter)
    const q = searchQuery.toLowerCase().trim()
    const matchesQuery =
      !q ||
      course.title.toLowerCase().includes(q) ||
      course.ageGrade.toLowerCase().includes(q) ||
      course.platforms.toLowerCase().includes(q) ||
      course.badge.toLowerCase().includes(q)

    const parsedAge = Number(childAge.trim())
    const matchesAge =
      !childAge.trim() ||
      Number.isNaN(parsedAge) ||
      (parsedAge >= course.minAge && parsedAge <= course.maxAge)

    const matchesGrade = gradeLevel === 'any' || course.grades.includes(gradeLevel)
    const matchesSkill = skillLevel === 'any' || course.skillLevel === skillLevel
    const matchesPlatform = platform === 'any' || course.platformList.includes(platform)

    return (
      matchesFilter &&
      matchesQuery &&
      matchesAge &&
      matchesGrade &&
      matchesSkill &&
      matchesPlatform
    )
  })

  return (
    <div className="min-h-screen max-w-[390px] mx-auto bg-light-surface flex flex-col pb-24">
      {/* Royal Blue Top Header */}
      <header className="sticky top-0 z-20 bg-royal-blue text-light-on-primary px-4 py-3.5 flex items-center justify-between shadow-sm">
        <h1 className="font-headline text-headline-sm text-light-on-primary">Our Courses</h1>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Filter courses"
            aria-expanded={filtersOpen}
            onClick={() => setFiltersOpen((prev) => !prev)}
            className={`relative inline-flex h-9 items-center gap-1 rounded-full px-3 text-light-on-primary transition-colors duration-state-change ${
              filtersOpen || activeFilterCount > 0
                ? 'bg-vibrant-orange text-on-vibrant-orange'
                : 'bg-royal-blue-deep/60 hover:bg-royal-blue-deep'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">tune</span>
            <span className="font-body text-label-sm">
              {activeFilterCount > 0 ? `Filters (${activeFilterCount})` : 'Filters'}
            </span>
          </button>
          <button
            type="button"
            aria-label="Search courses"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-royal-blue-deep/60 text-light-on-primary transition-colors duration-state-change hover:bg-royal-blue-deep"
          >
            <span className="material-symbols-outlined text-[20px]">search</span>
          </button>
        </div>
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
              placeholder="Search robotics, coding, Python, VEX..."
              className="w-full rounded-md border border-light-outline-variant bg-pure-white pl-10 pr-3.5 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-royal-blue focus:ring-2 focus:ring-light-primary-container focus:outline-none"
            />
          </div>
        </div>
      )}

      <main className="flex-1 px-4 pt-4 flex flex-col gap-3.5">
        {/* Horizontal Category Chips */}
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

        {/* Mobile-Optimized 2x2 Filter Panel */}
        {filtersOpen && (
          <section
            aria-label="Detailed course filters"
            className="rounded-lg bg-pure-white p-3.5 border border-light-outline-variant shadow-[0_2px_10px_rgba(30,64,175,0.06)] flex flex-col gap-3"
          >
            <div className="flex items-center justify-between">
              <span className="font-title text-label-lg text-light-on-surface">
                Filter by Student &amp; Platform
              </span>
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={resetDetailedFilters}
                  className="font-body text-label-sm text-royal-blue underline underline-offset-2"
                >
                  Clear all
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="flex flex-col gap-1">
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  Child&apos;s Age
                </span>
                <input
                  type="number"
                  min={4}
                  max={18}
                  inputMode="numeric"
                  value={childAge}
                  onChange={(e) => setChildAge(e.target.value)}
                  placeholder="Any age"
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-2.5 py-2 font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-royal-blue focus:bg-pure-white focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  Grade Level
                </span>
                <select
                  value={gradeLevel}
                  onChange={(e) => setGradeLevel(e.target.value)}
                  className="w-full rounded-md border border-light-outline-variant bg-pure-white px-2.5 py-2 font-body text-body-sm text-light-on-surface focus:border-royal-blue focus:outline-none"
                >
                  <option value="any">Any Grade</option>
                  <option value="prek-k">Pre-K – K</option>
                  <option value="1st-2nd">1st – 2nd</option>
                  <option value="3rd-5th">3rd – 5th</option>
                  <option value="6th-8th">6th – 8th</option>
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  Skill Level
                </span>
                <select
                  value={skillLevel}
                  onChange={(e) => setSkillLevel(e.target.value)}
                  className="w-full rounded-md border border-light-outline-variant bg-pure-white px-2.5 py-2 font-body text-body-sm text-light-on-surface focus:border-royal-blue focus:outline-none"
                >
                  <option value="any">Any Level</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                  <option value="Competition">Competition</option>
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  Robotics Platform
                </span>
                <select
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                  className="w-full rounded-md border border-light-outline-variant bg-pure-white px-2.5 py-2 font-body text-body-sm text-light-on-surface focus:border-royal-blue focus:outline-none"
                >
                  <option value="any">Any Platform</option>
                  <option value="LEGO SPIKE Essential">SPIKE Essential</option>
                  <option value="LEGO SPIKE Prime">SPIKE Prime</option>
                  <option value="LEGO WeDo 2.0 / EV3">WeDo 2.0 / EV3</option>
                  <option value="VEX IQ / VEX Code">VEX IQ / Code</option>
                  <option value="Scratch / Blockly">Scratch / Blockly</option>
                  <option value="Python">Python</option>
                </select>
              </label>
            </div>
          </section>
        )}

        {/* Course Cards List */}
        <div className="grid grid-cols-1 gap-4">
          {filteredCourses.length === 0 ? (
            <div className="rounded-lg bg-pure-white p-6 border border-light-outline-variant text-center flex flex-col items-center gap-2">
              <p className="font-title text-title-md text-light-on-surface">No courses found</p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Try adjusting your age, grade, or platform filters.
              </p>
              {(activeFilterCount > 0 || activeFilter !== 'all' || searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    resetDetailedFilters()
                    setActiveFilter('all')
                    setSearchQuery('')
                  }}
                  className="mt-1 rounded-md bg-light-primary-container px-3.5 py-1.5 font-body text-label-md text-royal-blue"
                >
                  Reset Filters
                </button>
              )}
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
                    <p className="font-body text-body-sm text-light-outline">{course.platforms}</p>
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
