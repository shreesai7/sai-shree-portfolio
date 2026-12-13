// Update this file to personalize the portfolio. Keep image paths relative to /public.
export const portfolio = {
  name: 'G. Sai Shree',
  brandMark: '<SG>',
  roles: ['MCA Student', 'Full Stack Developer', 'Python Developer', 'AI Enthusiast', 'React Developer'],
  intro: 'I’m an MCA student who enjoys building practical web applications, exploring AI, and turning ideas into simple, useful digital experiences.',
  heroButtons: [
    { label: 'View My Projects', href: '#projects', primary: true },
    { label: 'Download Resume', href: '/resume.pdf', primary: false, download: true }
  ],
  portrait: '/images/saishree.jpg',
  socials: [
    { label: 'GitHub', short: 'GH', href: 'https://github.com/shreesai7' },
    { label: 'LinkedIn', short: 'in', href: 'https://www.linkedin.com/in/saishreegiri/' },
    { label: 'Email', short: '✉', href: 'mailto:shreesai4580@gmail.com' }
  ],
  about: 'I’m currently pursuing my MCA and strengthening my skills through hands-on projects. I enjoy working across frontend and backend development, learning new tools, and improving the experience people have with technology.',
  facts: [
    { icon: '🎓', title: 'Education', detail: 'Master of Computer Applications (MCA) · New Prince Shri Bhavani College of Engineering and Technology · 2027' },
    { icon: '◎', title: 'Career Objective', detail: 'Seeking opportunities to learn, contribute, and grow as a developer.' },
    { icon: '♥', title: 'Interests', detail: 'Web Development · AI/ML · Data Analytics' }
  ],
  stats: [
    { value: '02', label: 'Projects' },
    { value: '05+', label: 'Technologies' },
    { value: '100%', label: 'Curiosity' }
  ],
  skillGroups: [
    {
      title: 'Technical Skills',
      items: [
        ['HTML5', 'html5/html5-original.svg'],
        ['CSS3', 'css3/css3-original.svg'],
        ['JavaScript', 'javascript/javascript-original.svg'],
        ['React', 'react/react-original.svg'],
        ['Python', 'python/python-original.svg'],
        ['FastAPI', 'fastapi/fastapi-original.svg'],
        ['Java', 'java/java-original.svg'],
        ['MySQL', 'mysql/mysql-original.svg'],
        ['Pandas', 'pandas/pandas-original.svg'],
        ['Jinja', 'https://cdn.simpleicons.org/jinja/ff1f8f'],


      ]
    },
    {
      title: 'Tools & Platforms',
      items: [
        ['Git', 'git/git-original.svg'],
        ['GitHub', 'github/github-original.svg'],
        ['VS Code', 'vscode/vscode-original.svg'],
        ['Vite', 'vitejs/vitejs-original.svg']
      ]
    }
  ],
  projects: [
    {
      name: 'Employee Performance & Attrition Analysis',
      shortName: 'HR ANALYTICS',
      category: ['ai', 'python'],
      description: 'A workforce analytics project focused on employee performance, attrition patterns, and clear visual insights.',
      details: 'Machine-learning project for exploring employee data, understanding attrition patterns and presenting HR analytics.',
      tags: ['Python', 'Machine Learning', 'FastAPI'],
      github: 'https://github.com/shreesai7/Employee-Performance-and-Attrition-Analysis',
      demoUrl: 'https://employee-performance-and-attrition-an.netlify.app/'
    },
    {
      name: 'DocGuard AI – Chat with Your PDF',
      shortName: 'DocGuard AI',
      category: ['ai', 'python'],
      description: 'A PDF question-answering app designed to let users upload a document and ask questions about its content.',
      details: 'Local-first PDF chatbot. Users upload documents and ask questions grounded in relevant document content.',
      tags: ['Python', 'FastAPI', 'SQLite', 'Ollama'],
      github: 'https://github.com/shreesai7/Docgurad_ai',
      demoUrl: ''
    }
  ],
  education: [
    {
      period: 'Current',
      title: 'Master of Computer Applications (MCA)',
      institution: 'New Prince Shri Bhavani College of Engineering and Technology',
      status: 'In progress',
      highlights: ['Computer Applications', 'Graduation year: 2027']
    },
    {
      period: '',
      title: 'Bachelor’s Degree in Commerce',
      institution: '',
      status: 'Completed',
      highlights: ['Gained knowledge of business workflows and how to manage them']
    }
  ],
  experience: [
    {
      period: 'June 2026 – October 2026',
      title: 'Project Internship',
      institution: 'Vyasaka Technologies, Chennai',
      status: '4 Months',
      description: 'Completed a 4-month Project Internship at Vyasaka Technologies, Chennai.',
      highlights: [
        'Worked on Python and JavaScript-based website and application development.',
        'Gained experience in software testing and documentation.',
        'Worked on application development, integration, and customization.',
        'Developed practical knowledge of real-world software development processes.'
      ]
    }
  ],
  certifications: [
    { name: 'Java Course', provider: 'NPTEL', certificateUrl: 'https://github.com/shreesai7/Java-certificate-/blob/main/NPTEL%20java.pdf' },
    { name: 'Internship Certificate', provider: 'Vyasaka Technologies', certificateUrl: 'https://github.com/shreesai7/Internship-Certificate-/blob/main/Sai%20Shree%20-%20Internship%20Letter.pdf' }
  ],
  contact: { email: 'shreesai4580@gmail.com', location: 'Chennai, Tamil Nadu' },
  footer: 'Developer Portfolio'
};