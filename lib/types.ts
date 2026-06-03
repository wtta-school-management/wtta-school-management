export type Learner = {
  id: string
  surname: string
  full_name: string
  known_as?: string | null
  grade?: string | null
  class_name?: string | null
}

export type AttendanceStatus = 'Present' | 'Absent' | 'Late' | 'Left Early'

export type AttendanceRow = {
  status: AttendanceStatus
}
