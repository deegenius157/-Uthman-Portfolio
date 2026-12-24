export const projectCategories = [
  'All',
  'Web & AI',
  'Surveying & GIS',
  'Manual QA',
]

export const projects = [
  {
    id: 'genusjob',
    index: '01',
    title: 'GenusJob',
    subtitle: 'Free resume builder & verified job listings — live at genusjob.com',
    category: 'Web & AI',
    status: 'Live',
    visual: 'genusjob',
    summary:
      'An end-to-end web platform built and deployed live for job seekers—combining a free resume builder with verified job listings in one clean, accessible interface.',
    highlights: [
      'Built and launched the complete platform end-to-end at genusjob.com.',
      'Created a free resume builder flow so candidates can put together structured, job-ready resumes.',
      'Designed verified job listing discovery with clear status indicators and focused search.',
      'Reviewed core user journeys, edge cases, and responsive UI states ahead of live deployment.',
    ],
    tags: [
      'Free Resume Builder',
      'Verified Job Listings',
      'End-to-End Build',
      'Responsive UI',
      'Live Deployment',
    ],
    // Add repository URL below if you want to link directly to the source code.
    links: {
      live: 'https://www.genusjob.com',
      repo: '',
    },
  },
  {
    id: 'static-gnss-processing-app',
    index: '02',
    title: 'Static GNSS Processing App — Frontend Upload & Tag',
    subtitle: 'RINEX upload, station tagging & FastAPI integration',
    category: 'Web & AI',
    status: 'PR Workflow',
    visual: 'gnss',
    summary:
      'Frontend upload and station-tagging workflow for a Static GNSS processing application built with React, Vite, and Tailwind CSS, integrated with a FastAPI backend for handling RINEX observation files.',
    highlights: [
      'Implemented RINEX file upload interface connected to FastAPI backend endpoints.',
      'Built explicit Base, Rover, and Leave out station tagging controls for clear processing setup.',
      'Added validation guardrails to prevent invalid tag combinations and guide accurate user input.',
      'Delivered cleanly through a scoped Git branch and pull request (PR) review workflow.',
    ],
    tags: [
      'React',
      'Vite',
      'Tailwind CSS',
      'FastAPI Integration',
      'RINEX Upload',
      'Base / Rover / Leave out',
      'PR Workflow',
    ],
    links: {
      live: '',
      repo: '',
    },
  },
  {
    id: 'field-surveying-gis-mapping',
    index: '03',
    title: 'Field Surveying & GIS Mapping',
    subtitle: 'Industrial Training — LARALEK & PRODECO',
    category: 'Surveying & GIS',
    status: 'Field & Office',
    visual: 'surveying',
    summary:
      'Hands-on Surveying Industrial Training across major infrastructure sites—supporting field measurements, differential positioning, GIS map production in QGIS, and technical survey drawings in AutoCAD without exposing confidential client data.',
    highlights: [
      'LARALEK Company — Assistant Surveyor at Winners Bridge, Ota.',
      'PRODECO Company — Assistant Surveyor at the Ark Legacy Auditorium project.',
      'Executed leveling workflows for elevation determination and height control checks, plus Total Station angular, distance, and coordinate observations.',
      'Applied Differential GPS techniques and processed field outputs into clear QGIS maps and structured AutoCAD survey drawings.',
    ],
    // Optional easy-to-edit training note rendered in project details.
    trainingNote:
      'Public-safe summary of practical Surveying Industrial Training with LARALEK Company (Winners Bridge, Ota) and PRODECO Company (Ark Legacy Auditorium project). No confidential project coordinates or client records are published.',
    tags: ['Leveling', 'Total Station', 'Differential GPS', 'QGIS', 'AutoCAD'],
    links: {
      live: '',
      repo: '',
    },
  },
  {
    id: 'manual-software-qa',
    index: '04',
    title: 'Manual Software QA',
    subtitle: 'Test.io — functional, UI & edge-case testing',
    category: 'Manual QA',
    status: 'Active Practice',
    visual: 'qa',
    summary:
      'Exploratory and structured manual testing through Test.io focused on catching functional defects, UI inconsistencies, and subtle edge-case failures across real user journeys.',
    highlights: [
      'Executed functional testing across core features, forms, navigation, and state transitions.',
      'Identified UI layout, responsiveness, alignment, and usability issues across viewports.',
      'Probed boundary conditions and non-happy-path edge cases to uncover hidden bugs.',
      'Documented findings clearly with concise summaries, expected vs. actual behavior, and reproduction steps.',
    ],
    tags: [
      'Test.io',
      'Functional Testing',
      'UI Testing',
      'Edge-Case Testing',
      'Bug Reporting',
    ],
    links: {
      live: '',
      repo: '',
    },
  },
]
