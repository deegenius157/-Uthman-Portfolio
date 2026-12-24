export const profile = {
  name: 'Shittu Uthman',
  initials: 'SU',
  eyebrow: 'Surveying & Geoinformatics · Web / AI · Manual QA',
  headline: 'Building precise spatial workflows, practical web products, and reliable software.',
  summary:
    'I am a Surveying & Geoinformatics practitioner, Web/AI builder, and Manual QA Tester. I combine geospatial discipline with modern frontend engineering and careful edge-case testing to deliver dependable work from field data to live applications.',
  location: 'Available for remote & field collaborations',
  contact: {
    email: 'uthmanshittu489@gmail.com',
    // Update phone number anytime if needed.
    phone: '+2348130001427',
    github: 'https://github.com/deegenius157',
    linkedin: 'https://www.linkedin.com/in/uthman-shittu-83a554405',
    x: '',
  },
  navLinks: [
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  disciplines: [
    {
      index: '01',
      title: 'Surveying & Geoinformatics',
      detail: 'Leveling, Total Station, Differential GPS, GNSS workflows, QGIS & AutoCAD.',
    },
    {
      index: '02',
      title: 'Web & AI Builder',
      detail: 'End-to-end web apps with React, Vite, Tailwind CSS, FastAPI integrations & AI workflows.',
    },
    {
      index: '03',
      title: 'Manual QA Testing',
      detail: 'Functional, UI, and edge-case testing on Test.io with clear, reproducible bug reports.',
    },
  ],
  skillGroups: [
    {
      id: 'surveying',
      title: 'Surveying & GIS',
      subtitle: 'Field data acquisition, control networks, processing, and spatial drafting.',
      skills: [
        'Leveling',
        'Total Station',
        'Differential GPS',
        'Static GNSS Processing',
        'RINEX Files',
        'QGIS Mapping',
        'AutoCAD Survey Work',
        'Geodetic Control Checks',
      ],
    },
    {
      id: 'web',
      title: 'Web Development',
      subtitle: 'Responsive frontend engineering, API integration, and modern shipping workflows.',
      skills: [
        'React',
        'Vite',
        'Tailwind CSS',
        'JavaScript (ES6+)',
        'FastAPI Integration',
        'REST APIs',
        'AI-Assisted Building',
        'Git & PR Workflows',
      ],
    },
    {
      id: 'qa',
      title: 'Manual QA',
      subtitle: 'Structured verification focused on usability, regressions, and real-world edge cases.',
      skills: [
        'Test.io',
        'Functional Testing',
        'UI / Layout Verification',
        'Edge-Case Testing',
        'Bug Reporting',
        'Reproduction Steps',
        'Cross-Browser Checks',
        'Guardrail Validation',
      ],
    },
  ],
  about: {
    paragraphs: [
      'My background starts in Surveying & Geoinformatics—where accuracy, control checks, and clean documentation are non-negotiable. Fieldwork with leveling instruments, Total Stations, Differential GPS, QGIS, and AutoCAD trained me to verify inputs carefully before trusting any output.',
      'I carry that same precision into building web and AI-powered products. Whether shipping an end-to-end platform like GenusJob or contributing frontend upload, tagging, and guardrail flows to a FastAPI-backed GNSS processing tool, I focus on clean interfaces that solve real workflow problems.',
      'Alongside building, I work as a Manual QA Tester on Test.io, examining software through functional, UI, and edge-case lenses. That perspective directly sharpens the products I build—helping me catch confusing states, validation gaps, and unexpected behavior early.',
    ],
    principles: [
      {
        title: 'Accuracy before speed',
        description: 'Validate inputs, build sensible guardrails, and double-check edge cases early.',
      },
      {
        title: 'Practical, end-to-end focus',
        description: 'Connect technical implementation directly to how real users work in the field or browser.',
      },
      {
        title: 'Clear communication',
        description: 'Keep pull requests focused, maps readable, and bug reports concise and reproducible.',
      },
    ],
    // Easy-to-edit Surveying Industrial Training placements (public-safe summary only).
    industrialTraining: [
      {
        company: 'LARALEK Company',
        role: 'Assistant Surveyor',
        project: 'Winners Bridge, Ota',
        focus: 'Practical field surveying — leveling, Total Station, Differential GPS, QGIS mapping & AutoCAD survey work.',
      },
      {
        company: 'PRODECO Company',
        role: 'Assistant Surveyor',
        project: 'Ark Legacy Auditorium project',
        focus: 'Field survey support, control checks, leveling, spatial data capture, QGIS & AutoCAD drafting.',
      },
    ],
  },
}
