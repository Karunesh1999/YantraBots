import React from 'react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Home', icon: 'home', end: true },
  { to: '/courses', label: 'Courses', icon: 'school', end: false },
  { to: '/schedule', label: 'Schedule', icon: 'calendar_month', end: false },
  { to: '/portal', label: 'Portal', icon: 'account_circle', end: false },
  { to: '/more', label: 'More', icon: 'more_horiz', end: false },
]

export const BottomNav: React.FC = () => {
  return (
    <nav
      aria-label="Primary"
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] z-30 bg-pure-white border-t border-light-outline-variant px-2 py-1.5 grid grid-cols-5"
    >
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-0.5 py-1 transition-colors duration-state-change ${
              isActive
                ? 'text-royal-blue'
                : 'text-light-outline hover:text-royal-blue'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <span
                className="material-symbols-outlined text-[22px]"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {item.icon}
              </span>
              <span className="font-body text-label-sm">{item.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}

export default BottomNav
