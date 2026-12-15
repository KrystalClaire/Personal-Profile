const base = import.meta.env.BASE_URL

export const profile = {
  name: 'Krystal Claire Alvarez',
  role: 'BSIT Student, Data Analyst',
  tagline: 'I build simple, responsive websites that are easy to use.',
  about: 'I am currently focused on my studies and continuously learning new skills to improve myself. I am interested in personal growth, technology, and discovering new opportunities. My goal is to finish my studies, build a successful career, and become a better version of myself.',
  email: 'kralvarez@student.apc.edu.ph',
  github: 'KrystalClaire',
  linkedin: 'https://www.linkedin.com/in/krystal-claire-alvarez-55a432378/',
}

export const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Bootstrap', 'Git', 'Figma']

export const projects = [
  { id: 1, title: 'Study Buddy', category: 'Design', description: 'A React and Vite project I built for my USERDES class.', tags: ['React', 'Vite'], image: `${base}images/study-buddy.png`, link: 'https://github.com/KrystalClaire/Study-Buddy' },
  { id: 2, title: 'My Profile', category: 'Web', description: 'A personal profile website with home, about and stories pages, built for my WebProg class.', tags: ['HTML', 'CSS'], image: `${base}images/my-profile.png`, link: 'https://github.com/KrystalClaire/My-Profile' },
  { id: 3, title: 'Mini Expense Tracker', category: 'Web', description: 'A small expense tracker built with HTML and JavaScript for my WebProg class.', tags: ['HTML', 'JavaScript'], image: `${base}images/mini-expense-tracker.png`, link: 'https://github.com/KrystalClaire/Mini-Expense-Tracker' },
  { id: 4, title: 'Personal Profile App', category: 'Web', description: 'A personal profile website built with React and Vite, deployed on GitHub Pages.', tags: ['React', 'Vite'], image: `${base}images/personal-profile-app.png`, link: 'https://github.com/KrystalClaire/MOBPROG-IT252-My-Profile' },
] 
export const repoNotes = {
  'Study-Buddy': 'A React and Vite project built for my USERDES class.',
  'My-Profile': 'A personal profile website with home, about and stories pages, built with HTML and CSS for my WebProg class.',
  'Mini-Expense-Tracker': 'A small expense tracker built with HTML and JavaScript for my WebProg class.',
  'MOBPROG-IT252-My-Profile': 'A personal profile website built with React and Vite, deployed on GitHub Pages.',
}