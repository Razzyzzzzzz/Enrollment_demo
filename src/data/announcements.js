// SAMPLE announcements — not official school notices.
export const announcements = [
  { id: 1, category: 'Enrollment', date: '2027-03-01', title: 'Enrollment reminder for incoming Grade 11', body: 'Sample: Incoming Grade 11 learners are reminded to prepare their documents ahead of the enrollment period. Final dates will be posted by the school.' },
  { id: 2, category: 'Enrollment', date: '2027-03-10', title: 'Check your requirements early', body: 'Sample: Review the requirements checklist and prepare copies of your documents to avoid delays.' },
  { id: 3, category: 'Academic', date: '2027-04-05', title: 'Orientation for new Senior High learners', body: 'Sample: An orientation will introduce strands, schedules, and school policies. Details are placeholders.' },
  { id: 4, category: 'Academic', date: '2027-05-12', title: 'Strand consultation sessions', body: 'Sample: Guidance staff may hold consultations to help learners choose a strand.' },
  { id: 5, category: 'Activities', date: '2027-06-20', title: 'Buwan ng Wika celebration', body: 'Sample: Learners are invited to join language-month activities. Schedule to be announced.' },
  { id: 6, category: 'Activities', date: '2027-07-15', title: 'Campus clean-up drive', body: 'Sample: A school-wide clean-up activity for learners and teachers.' }
]
export const categories = ['All', 'Enrollment', 'Academic', 'Activities']
export const fmt = (d) => new Date(d).toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' })
