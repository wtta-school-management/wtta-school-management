create table if not exists teachers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text unique not null,
  class_name text,
  role text default 'teacher',
  created_at timestamp with time zone default now()
);

create table if not exists learners (
  id uuid primary key default gen_random_uuid(),
  surname text not null,
  full_name text not null,
  known_as text,
  dob text,
  gender text,
  grade text,
  class_name text,
  admin_number text unique,
  created_at timestamp with time zone default now()
);

create table if not exists attendance (
  id uuid primary key default gen_random_uuid(),
  attendance_date date not null,
  learner_id uuid references learners(id) on delete cascade,
  status text not null check (status in ('Present', 'Absent', 'Late', 'Left Early')),
  reason text,
  captured_by text,
  created_at timestamp with time zone default now(),
  unique(attendance_date, learner_id)
);

create table if not exists marks (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid references learners(id) on delete cascade,
  term text not null,
  subject text not null,
  assessment text not null,
  mark numeric,
  total numeric,
  captured_by text,
  created_at timestamp with time zone default now()
);

create table if not exists daily_activities (
  id uuid primary key default gen_random_uuid(),
  activity_date date not null,
  teacher_name text,
  class_name text,
  subject text,
  activity_done text,
  homework text,
  notes text,
  created_at timestamp with time zone default now()
);

insert into teachers (full_name, email, class_name, role)
values ('Demo Teacher', 'teacher@example.com', 'Duck', 'teacher')
on conflict (email) do nothing;

insert into learners (surname, full_name, known_as, dob, gender, grade, class_name, admin_number)
values 
('Khumalo', 'Mikayla Khumalo', 'Mikayla', '2023/11/15', 'Female', 'RRR', 'Duck', '000004'),
('Koloto', 'Bohale Flora Koloto', 'Flora', '2023/12/13', 'Female', 'RRR', 'Duck', '000001')
on conflict (admin_number) do nothing;
