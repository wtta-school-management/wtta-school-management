import Link from 'next/link'

const sections = [
  {
    href: '/dashboard',
    title: 'Principal Dashboard',
    description: 'View learner totals and today\'s attendance summary.'
  },
  {
    href: '/attendance',
    title: 'Capture Attendance',
    description: 'Mark learners present, absent, late, or left early.'
  },
  {
    href: '/marks',
    title: 'Capture Marks',
    description: 'Record assessment marks by learner, term, and subject.'
  },
  {
    href: '/activities',
    title: 'Daily Activities',
    description: 'Record class work, homework, and teacher notes.'
  }
]

export default function HomePage() {
  return (
    <main className="container">
      <section className="hero">
        <p className="eyebrow">WTTA School Management</p>
        <h1>Simple tools for daily school admin.</h1>
        <p>
          Manage attendance, marks, and class activities from one lightweight dashboard.
        </p>
      </section>

      <section className="grid" aria-label="Management sections">
        {sections.map((section) => (
          <Link className="card link-card" href={section.href} key={section.href}>
            <h2>{section.title}</h2>
            <p>{section.description}</p>
          </Link>
        ))}
      </section>
    </main>
  )
}
