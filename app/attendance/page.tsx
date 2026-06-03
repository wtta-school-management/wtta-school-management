'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { isSupabaseConfigured, supabase } from '@/lib/supabase'
import type { AttendanceStatus, Learner } from '@/lib/types'

const statuses: AttendanceStatus[] = ['Present', 'Absent', 'Late', 'Left Early']

export default function AttendancePage() {
  const [learners, setLearners] = useState<Learner[]>([])
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [selectedStatuses, setSelectedStatuses] = useState<Record<string, AttendanceStatus>>({})
  const [message, setMessage] = useState('')

  useEffect(() => {
    async function loadLearners() {
      if (!isSupabaseConfigured) {
        setMessage('Add your Supabase environment variables in Vercel to load learners.')
        return
      }

      const { data, error } = await supabase
        .from('learners')
        .select('id, surname, full_name, known_as, grade, class_name')
        .order('surname')

      if (error) {
        setMessage(error.message)
        return
      }

      setLearners((data || []) as Learner[])
    }

    loadLearners()
  }, [])

  async function saveAttendance() {
    if (!isSupabaseConfigured) {
      setMessage('Supabase is not configured yet.')
      return
    }

    const rows = learners.map((learner) => ({
      attendance_date: date,
      learner_id: learner.id,
      status: selectedStatuses[learner.id] || 'Present',
      captured_by: 'Teacher'
    }))

    const { error } = await supabase
      .from('attendance')
      .upsert(rows, { onConflict: 'attendance_date,learner_id' })

    setMessage(error ? error.message : 'Attendance saved successfully.')
  }

  return (
    <main className="container">
      <nav className="nav"><Link href="/">Home</Link></nav>
      <h1>Attendance Capture</h1>
      <section className="card form-row">
        <label htmlFor="attendance-date">Date</label>
        <input id="attendance-date" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        <button onClick={saveAttendance}>Save Attendance</button>
      </section>
      {message ? <p className="notice">{message}</p> : null}
      <div className="table-wrap">
        <table>
          <thead><tr><th>Surname</th><th>Name</th><th>Class</th><th>Status</th></tr></thead>
          <tbody>
            {learners.map((learner) => (
              <tr key={learner.id}>
                <td>{learner.surname}</td>
                <td>{learner.full_name}</td>
                <td>{learner.class_name || '-'}</td>
                <td>
                  <select
                    value={selectedStatuses[learner.id] || 'Present'}
                    onChange={(event) =>
                      setSelectedStatuses({
                        ...selectedStatuses,
                        [learner.id]: event.target.value as AttendanceStatus
                      })
                    }
                  >
                    {statuses.map((status) => <option key={status}>{status}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}
