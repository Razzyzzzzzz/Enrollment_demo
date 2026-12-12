// DEMO requirements — not official school policy. Replace with the school's verified list.
export const requirementGroups = [
  { id: 'g7', short: 'Grade 7', title: 'Incoming Grade 7 Students', level: 'Junior High School',
    items: ['Grade 6 report card (Form 138)', 'PSA birth certificate copy', 'Learner Reference Number (LRN)', 'Good moral certificate', '2×2 ID photos'],
    cta: { label: 'Ask the school', to: '/contact' } },
  { id: 'g11', short: 'Grade 11', title: 'New Grade 11 Students', level: 'Senior High School',
    items: ['Grade 10 report card (Form 138)', 'PSA birth certificate copy', 'Good moral certificate', '2×2 ID photos'],
    cta: { label: 'Start enrollment', to: '/enrollment' } },
  { id: 'transferee', short: 'Transferees', title: 'Transferees', level: 'Junior and Senior High School',
    items: ['Report card (Form 138)', 'Transfer credentials', 'PSA birth certificate copy', 'Good moral certificate'],
    cta: { label: 'Start enrollment', to: '/enrollment' } },
  { id: 'returning', short: 'Returning', title: 'Returning Students', level: 'Junior and Senior High School',
    items: ['Previous school year report card', 'Updated contact information', 'Parent or guardian consent form'],
    cta: { label: 'Start enrollment', to: '/enrollment' } }
]