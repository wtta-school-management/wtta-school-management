'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { isSupabaseConfigured, supabase } from '@/lib/supabase'
import type { Learner } from '@/lib/types'

const initialForm = {
  learner_id: '',
  term: 'Term 1',
  subject: '',
  assessment: '',
  mark: '',
  total: ''
}

export default function MarksPage() {
  const [learners, setLearners] = useState<Learner[]>([])
  const [form, setForm] = useState(initialForm)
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

  async function saveMark() {
    if (!isSupabaseConfigured) {
      setMessage('Supabase is not configured yet.')
      return
    }

    if (!form.learner_id || !form.subject || !form.assessment) {
      setMessage('Choose a learner and complete the subject and assessment fields.')
      return
    }

    const { error } = await supabase.from('marks').insert({
      ...form,
      mark: Number(form.mark),
      total: Number(form.total),
      captured_by: 'Teacher'
    })

    if (error) {
      setMessage(error.message)
      return
    }

    setForm(initialForm)
    setMessage('Mark saved successfully.')
  }

  return (
    <main className="container">
      <nav className="nav"><Link href="/">Home</Link></nav>
      <h1>Marks Capture</h1>
      <section className="card grid">
        <select value={form.learner_id} onChange={(event) => setForm({ ...form, learner_id: event.target.value })}>
          <option value="">Select learner</option>
          {learners.map((learner) => (
            <option key={learner.id} value={learner.id}>{learner.surname} {learner.full_name}</option>
          ))}
        </select>
        <input placeholder="Term" value={form.term} onChange={(event) => setForm({ ...form, term: event.target.value })} />
        <input placeholder="Subject" value={form.subject} onChange={(event) => setForm({ ...form, subject: event.target.value })} />
        <input placeholder="Assessment" value={form.assessment} onChange={(event) => setForm({ ...form, assessment: event.target.value })} />
        <input placeholder="Mark" inputMode="decimal" value={form.mark} onChange={(event) => setForm({ ...form, mark: event.target.value })} />
        <input placeholder="Total" inputMode="decimal" value={form.total} onChange={(event) => setForm({ ...form, total: event.target.value })} />
      </section>
      <button onClick={saveMark}>Save Mark</button>
      {message ? <p className="notice">{message}</p> : null}
    </main>
  )
}
