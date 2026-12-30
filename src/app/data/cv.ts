/**
 * Sample CV content. Replace this profile before hosting the site.
 * Also update the title, description, and JSON-LD in `src/index.html`,
 * and the name in `public/manifest.webmanifest`.
 */
export interface CvLink {
  label: string;
  href: string;
}

export interface CvRole {
  title: string;
  company: string;
  location: string;
  start: string;
  end: string | null;
  bullets: string[];
}

export interface CvProject {
  name: string;
  summary: string;
  stack: string[];
  href: string | null;
}

export interface CvSkillGroup {
  label: string;
  items: string[];
}

export interface CvEducation {
  qualification: string;
  school: string;
  start: string;
  end: string | null;
  detail: string | null;
}

export interface Cv {
  name: string;
  role: string;
  location: string;
  summary: string;
  links: CvLink[];
  experience: CvRole[];
  projects: CvProject[];
  skills: CvSkillGroup[];
  education: CvEducation[];
}

export function formatPeriod(start: string, end: string | null): string {
  return `${start} – ${end ?? 'Present'}`;
}

export const cv: Cv = {
  name: 'Matthew Hamilton',
  role: 'Full stack developer',
  location: 'Remote or hybrid',
  summary:
    'I work across the stack, but I’m happiest on the frontend—turning product ideas into interfaces that feel fast and easy to use, and tying them to solid APIs when the job calls for it. Remote and hybrid setups work well for me.',
  links: [
    { label: 'Email', href: 'mailto:work.hamiltonhealthandfitness@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/MatthewTHamilton' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/matthew-hamilton-5461282a1/',
    },
  ],
  experience: [
    {
      title: 'IT, CAT & Digital Technology teacher',
      company: 'Alexander Road High School',
      location: 'Gqeberha (Port Elizabeth), South Africa',
      start: '2024',
      end: null,
      bullets: [
        'Teach IT, Computer Applications Technology, and Digital Technology on the CAPS curriculum—helping learners go from first principles to real programming and digital literacy.',
        'Design lessons, assessments, and exam papers that match departmental guidelines and still feel approachable in the classroom.',
        'Keep the computer lab running: sort network and hardware issues so teaching time is not lost to downtime.',
        'Lead the school eSports programme and coordinate with staff, parents, and learners on discipline and progress in a busy high school environment.',
      ],
    },
    {
      title: 'Software developer',
      company: 'COMPRSA',
      location: 'Gqeberha (Port Elizabeth), South Africa',
      start: '2024',
      end: '2025',
      bullets: [
        'Built custom features on existing applications so clients got solutions that matched how they actually worked day to day.',
        'Worked alongside senior developers on harder problems, and joined code reviews to keep quality consistent and share what I learned.',
        'Tracked down bugs through structured testing and debugging, then tightened performance and readability in the codebase.',
        'Shipped responsive UI changes so web apps behaved properly across screen sizes, not just on a developer laptop.',
        'Supported clients directly when something broke—clear updates, realistic expectations, and follow-through when juggling more than one project.',
      ],
    },
    {
      title: 'Project coordinator',
      company: 'Metior Gauging',
      location: 'Gqeberha (Port Elizabeth), South Africa',
      start: '2022',
      end: '2022',
      bullets: [
        'Turned vague briefs into project plans with scope, milestones, and timelines people could actually follow.',
        'Watched schedules and budgets closely—hours, costs, and blockers—so work stayed on track and surprises stayed small.',
        'Kept documentation accurate throughout delivery, which made handovers and later audits far less painful.',
        'Stepped in early when quality or pace slipped instead of letting issues compound at the end of a job.',
      ],
    },
  ],
  projects: [
    {
      name: 'CV portfolio — Angular',
      summary:
        'This site: the same CV as a progressive web app with section pagination, a dropdown menu, light/dark theme, and offline-friendly caching. Built to show how I structure Angular apps—typed content, standalone components, and routing that stays shareable.',
      stack: ['Angular', 'TypeScript', 'PWA'],
      href: 'https://github.com/MatthewTHamilton/angular-cv',
    },
    {
      name: 'CV portfolio — React',
      summary:
        'A React rebuild of this CV with the same content and UX goals—employers can compare how I handle routing, layout, and PWA concerns in another ecosystem. In progress; links will go live when it is hosted.',
      stack: ['React', 'TypeScript', 'PWA'],
      href: null,
    },
    {
      name: 'CV portfolio — Vue',
      summary:
        'The third pass of the same idea in Vue: one résumé, three frameworks, so reviewers can see consistent product thinking across Angular, React, and Vue—not three unrelated demos.',
      stack: ['Vue', 'TypeScript', 'PWA'],
      href: null,
    },
  ],
  skills: [
    {
      label: 'Languages & markup',
      items: ['TypeScript', 'JavaScript', 'HTML', 'CSS / SCSS', 'Java', 'Delphi'],
    },
    {
      label: 'Frontend',
      items: ['Angular', 'React', 'Vue', 'Responsive UI'],
    },
    {
      label: 'Backend',
      items: ['C#', '.NET', '.NET Core'],
    },
    {
      label: 'Practices',
      items: [
        'Git',
        'Testing & debugging',
        'Code reviews',
        'Progressive web apps',
        'Technical documentation',
      ],
    },
  ],
  education: [
    {
      qualification: 'NDip Software Development',
      school: 'Nelson Mandela University',
      start: '2023',
      end: null,
      detail:
        'Third year in progress—two modules left to finish the diploma while I keep building real projects alongside coursework.',
    },
    {
      qualification: 'Bachelor of Human Movement Science (Health Sciences)',
      school: 'Nelson Mandela University',
      start: '2019',
      end: '2022',
      detail:
        'Completed cum laude. Golden Key Honour Society member—same discipline and attention to detail I bring to engineering work now.',
    },
    {
      qualification: 'Coding & creative tech (self-paced)',
      school: 'Udemy',
      start: '2022',
      end: null,
      detail:
        'A steady stream of completed courses in software development, plus video editing and post-production in DaVinci Resolve—useful when projects need clear demos or walkthroughs.',
    },
  ],
};
