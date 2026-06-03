'use client'

import Link from 'next/link'
import { useState } from 'react'
import { isSupabaseConfigured, supabase } from '@/lib/supabase'

const initialForm = {
  activity_date: new Date().toISOString().slice(0, 10),
  teacher_name: '',
  class_name: '',
  subject: '',
  activity_done: '',
  homework: '',
  notes: ''
}

export default function ActivitiesPage() {
  const [form, setForm] = useState(initialForm)
  const [message, setMessage] = useState('')

  async function saveActivity() {
    if (!isSupabaseConfigured) {
      setMessage('Supabase is not configured yet.')
      return
    }

    const { error } = await supabase.from('daily_activities').insert(form)

    if (error) {
      setMessage(error.message)
      return
    }

    setForm({ ...initialForm, activity_date: new Date().toISOString().slice(0, 10) })
    setMessage('Daily activity saved successfully.')
  }

  return (
    <main className="container">
      <nav className="nav"><Link href="/">Home</Link></nav>
      <h1>Daily Class Activities</h1>
      <section className="card grid">
        <input type="date" value={form.activity_date} onChange={(event) => setForm({ ...form, activity_date: event.target.value })} />
        <input placeholder="Teacher name" value={form.teacher_name} onChange={(event) => setForm({ ...form, teacher_name: event.target.value })} />
        <input placeholder="Class" value={form.class_name} onChange={(event) => setForm({ ...form, class_name: event.target.value })} />
        <input placeholder="Subject" value={form.subject} onChange={(event) => setForm({ ...form, subject: event.target.value })} />
        <textarea placeholder="Activity done" value={form.activity_done} onChange={(event) => setForm({ ...form, activity_done: event.target.value })} />
        <textarea placeholder="Homework" value={form.homework} onChange={(event) => setForm({ ...form, homework: event.target.value })} />
        <textarea placeholder="Notes" value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} />
      </section>
      <button onClick={saveActivity}>Save Activity</button>
      {message ? <p className="notice">{message}</p> : null}
    </main>
  )
}
