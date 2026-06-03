'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { isSupabaseConfigured, supabase } from '@/lib/supabase'
import type { AttendanceRow } from '@/lib/types'

export default function DashboardPage() {
  const [learnerCount, setLearnerCount] = useState(0)
  const [attendance, setAttendance] = useState<AttendanceRow[]>([])
  const [message, setMessage] = useState('')
  const today = useMemo(() => new Date().toISOString().slice(0, 10), [])

  useEffect(() => {
    async function loadDashboard() {
      if (!isSupabaseConfigured) {
        setMessage('Add your Supabase environment variables in Vercel to load live data.')
        return
      }

      const learnersResult = await supabase
        .from('learners')
        .select('*', { count: 'exact', head: true })

      const attendanceResult = await supabase
        .from('attendance')
        .select('status')
        .eq('attendance_date', today)

      if (learnersResult.error || attendanceResult.error) {
        setMessage(learnersResult.error?.message || attendanceResult.error?.message || 'Could not load dashboard.')
        return
      }

      setLearnerCount(learnersResult.count || 0)
      setAttendance((attendanceResult.data || []) as AttendanceRow[])
    }

    loadDashboard()
  }, [today])

  const present = attendance.filter((row) => row.status === 'Present').length
  const absent = attendance.filter((row) => row.status === 'Absent').length

  return (
    <main className="container">
      <nav className="nav"><Link href="/">Home</Link></nav>
      <h1>Principal Dashboard</h1>
      {message ? <p className="notice">{message}</p> : null}
      <section className="grid">
        <article className="card"><h2>Total Learners</h2><strong>{learnerCount}</strong></article>
        <article className="card"><h2>Present Today</h2><strong>{present}</strong></article>
        <article className="card"><h2>Absent Today</h2><strong>{absent}</strong></article>
      </section>
    </main>
  )
}
