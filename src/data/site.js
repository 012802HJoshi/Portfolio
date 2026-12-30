// All the words on the site live here. Change them here, not in the components.
import workServer from '../art/work-game-server.svg?raw'
import workLeaderboards from '../art/work-leaderboards.svg?raw'
import workAnalyst from '../art/work-revenue-analyst.svg?raw'
import workGateway from '../art/work-api-gateway.svg?raw'
import workCloud from '../art/work-cloud.svg?raw'
import workDeployment from '../art/work-deployment.svg?raw'
import stackScreen from '../art/stack-screen.svg?raw'
import stackBackend from '../art/stack-backend.svg?raw'
import stackData from '../art/stack-data.svg?raw'
import stackRelease from '../art/stack-release.svg?raw'
import stackServers from '../art/stack-servers.svg?raw'
import stackCloud from '../art/stack-cloud.svg?raw'

// The address of the site, with no slash at the end.
// Google needs it for the sitemap, the canonical link and the sharing picture. Vercel and Netlify
// give their own address to the build, so it could be empty there without a custom domain.
export const siteUrl = 'https://harshitjoshidev.com'

// What Google shows for the site, and the picture that LinkedIn and WhatsApp show for a shared link.
export const seo = {
  title: 'Harshit Joshi | Software Developer and Backend Engineer',
  description:
    'Harshit Joshi is a software engineer in Dehradun, India, with 2+ years of experience in Node.js backends, Google Cloud, AWS and CI/CD. Open to full-time and remote roles.',
  image: '/share.png',
  imageAlt: 'Harshit Joshi, Software Developer, above a strip of fire made of text characters',
  jobTitle: ['Software Engineer', 'Software Developer', 'Backend Developer'],
  knowsAbout: [
    'Backend development',
    'Node.js',
    'JavaScript',
    'Real-time servers',
    'Google Cloud',
    'AWS',
    'CI/CD',
    'Docker',
    'Kubernetes',
    'Agentic AI',
  ],
}

// The page for people who search for someone to hire. The build writes it to its own address.
export const hire = {
  path: '/hire-software-developer/',
  title: 'Hire Harshit Joshi | Software Developer in Dehradun, India',
  description:
    'Hire Harshit Joshi, a software developer in Dehradun, India, for full-time or remote work on Node.js backends, Google Cloud and AWS infrastructure, and CI/CD pipelines.',
  heading: 'Hire Harshit Joshi, a Software Developer in Dehradun, India',
  lead: 'I am a software engineer with 2+ years of experience in backend development, cloud infrastructure and CI/CD. I am open to full-time and remote roles.',
  work: [
    {
      title: 'Backend Development',
      text: 'I write APIs and real-time servers in Node.js, with MySQL, MongoDB and Redis for the data.',
      projects: ['Real-Time Multiplayer Game Server', 'Global and Monthly Leaderboards', 'High-Performance API Gateway'],
    },
    {
      title: 'Cloud Infrastructure',
      text: 'I set up and manage servers, networks, firewalls, databases and storage on Google Cloud, and I also work with AWS.',
      projects: ['Managing Cloud Infrastructure'],
    },
    {
      title: 'CI/CD and Deployment',
      text: 'I build pipelines with Jenkins and GitHub Actions, and deploy with Docker, Ansible, Nginx and Kubernetes.',
      projects: ['Automated Deployment to a VM'],
    },
    {
      title: 'Agentic AI',
      text: 'I work on AI assistants that answer questions from company data, using SQL for the numbers and RAG for the context.',
      projects: ['AI Revenue Analyst'],
    },
  ],
  questions: [
    {
      question: 'What roles are you looking for?',
      answer: 'Software Engineer, Software Developer and Backend Developer roles, full-time or remote.',
    },
    {
      question: 'Where are you based?',
      answer: 'In Dehradun, Uttarakhand, India. My time zone is India Standard Time (UTC+5:30).',
    },
    {
      question: 'Which languages do you write?',
      answer: 'JavaScript with Node.js, Java and C. For the screen I use React and Next.js.',
    },
    {
      question: 'How can I reach you?',
      answer: 'Send me an email, a WhatsApp message or a message on LinkedIn. My resume is below as a PDF.',
    },
  ],
}

export const email = 'harshitjoshi2002@gmail.com'
export const phone = { label: '+91 95489 41358', href: 'tel:+919548941358' }

// Opens a WhatsApp chat with this first message typed in. The visitor still presses send.
const whatsappMessage = 'Hi Harshit, I saw your portfolio and would like to talk.'
export const whatsapp = `https://wa.me/919548941358?text=${encodeURIComponent(whatsappMessage)}`

// The PDF is public/resume.pdf. To change it, replace that file and keep the name.
// If this is set to '', the resume links open an email asking for the resume instead.
const resumeFile = '/resume.pdf'

export const resume = resumeFile
  ? { href: resumeFile, label: 'View resume', external: true }
  : {
      href: `mailto:${email}?subject=${encodeURIComponent('Resume request')}`,
      label: 'Ask for my resume by email',
      external: false,
    }

export const menu = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const intro =
  'I build scalable backend systems and real-time servers, configure their virtual machines, manage cloud infrastructure on GCP and AWS, release every change through CI/CD pipelines, and also work on Agentic AI.'

export const facts = [
  ['Name', 'Harshit Joshi'],
  ['Role', 'Software Engineer'],
  ['Based In', 'Dehradun, Uttarakhand, India'],
  ['Experience', '2+ years'],
  ['What I Build', 'Backend systems, cloud infrastructure and CI/CD pipelines'],
  ['Languages', 'JavaScript, NodeJs, Java, C'],
  ['Cloud', 'Google Cloud (GCP), AWS'],
  ['CI/CD', 'Jenkins, GitHub Actions'],
  ['Deployment', 'Docker, Nginx, Ansible, Kubernetes'],
  ['Open To', 'Full-time and remote work'],
]

// Rows of two. "size" sets how wide each picture is.
export const projectRows = [
  {
    align: 'end',
    projects: [
      {
        title: 'Real-Time Multiplayer Game Server',
        text: 'A Node.js server for a real-time multiplayer Unity game. I used native WebSocket because Unity has no built-in Socket.IO client.',
        art: workServer,
        size: 'small',
      },
      {
        title: 'Global and Monthly Leaderboards',
        text: 'A leaderboard backend for Unity games with 100K+ downloads, built with Redis and MongoDB.',
        art: workLeaderboards,
        size: 'large',
      },
    ],
  },
  {
    align: 'start',
    projects: [
      {
        title: 'AI Revenue Analyst',
        text: 'An AI assistant that answers plain-English questions about ad spend, revenue and user activity. It uses SQL for the numbers and RAG for the business context behind them, across Google Ads, AdMob, in\u2011app purchase and GA4 data.',
        art: workAnalyst,
        size: 'large',
      },
      {
        title: 'High-Performance API Gateway',
        text: 'A single entry point for backend services, with reverse proxying, load balancing, rate limiting, circuit breakers, authentication and service discovery.',
        art: workGateway,
        size: 'small',
      },
    ],
  },
  {
    align: 'right',
    projects: [
      {
        title: 'Managing Cloud Infrastructure',
        text: 'I manage Compute Engine VMs, VPC networks, firewalls, load balancing, Cloud SQL, Cloud Storage, IAM, monitoring, logging and serverless apps.',
        art: workCloud,
        size: 'medium',
      },
      {
        title: 'Automated Deployment to a VM',
        text: 'Jenkins and GitHub Actions run the CI/CD pipeline. Ansible configures the server, Docker runs the services, and Nginx handles incoming traffic.',
        art: workDeployment,
        size: 'medium',
      },
    ],
  },
]

// Words in [brackets] are tools and get the highlight.
export const stack = [
  {
    title: 'The Screen',
    text: 'It starts with what people see. I build pages with [HTML], [CSS] and [Tailwind CSS], then bring them to life with [JavaScript], [React] and [Next.js].',
    color: '#F7D9C6',
    art: stackScreen,
  },
  {
    title: 'The Backend',
    text: 'Every click needs an answer. I write the APIs that give it in [Node.js], and use [WebSocket] when updates must arrive live. I also write [Java] and [C].',
    color: '#DDE2F5',
    art: stackBackend,
  },
  {
    title: 'The Data',
    text: 'The answer has to live somewhere. I store data in [MySQL] and [MongoDB], and use [Redis] when it has to be fast.',
    color: '#E3DAF5',
    art: stackData,
  },
  {
    title: 'The Release',
    text: 'Then it has to ship. I keep the code in [Git], pack it with [Docker], and let [Jenkins] and [GitHub Actions] build each change and release it to [Kubernetes].',
    color: '#F8E8B4',
    art: stackRelease,
  },
  {
    title: 'The Servers',
    text: 'Now it needs a home. I work on [Linux], script the routine jobs in [Bash], set up servers with [Ansible], route traffic with [Nginx] and run containers on [Kubernetes].',
    color: '#CBE6EC',
    art: stackServers,
  },
  {
    title: 'The Cloud',
    text: 'Under it all is the cloud. I run it all on [Google Cloud] and [AWS], and the feature is live.',
    color: '#CFE8D8',
    art: stackCloud,
  },
]

export const stages = [
  {
    name: 'Plan',
    text: 'I agree on what is in scope, then split the work into small tasks before I write any code.',
    alt: 'Plan: a plot is marked out on the ground, next to a screen with a task board',
  },
  {
    name: 'Design',
    text: 'I map the APIs, the data and the cloud services, so that every part has one clear job.',
    alt: 'Design: a blueprint with the outline of a server station in three floors, Data, API and Nginx',
  },
  {
    name: 'Build',
    text: 'I write the backend in small changes, each on its own Git branch, so that each one is easy to review.',
    alt: 'Build: the Data and API floors are in place inside scaffolding, and the Nginx floor is on its way down',
  },
  {
    name: 'Test',
    text: 'Jenkins or GitHub Actions builds every change and runs the tests before it can go out.',
    alt: 'Test: a blue scanner passes over the finished station, and the screen lists the checks',
  },
  {
    name: 'Deploy',
    text: 'I package the app with Docker, deploy it to a VM on Google Cloud with Ansible, and serve it through Nginx.',
    alt: 'Deploy: a container sits on the roof of the station, and three devices are connected to it',
  },
  {
    name: 'Monitor',
    text: 'I watch the logs and alerts, fix what breaks, and take what I learn into the next plan.',
    alt: 'Monitor: the station is running with a signal on its roof, and the screen shows charts',
  },
]

export const linkedIn = 'https://www.linkedin.com/in/harshit-joshi-120910279/'

export const profiles = [
  { label: 'GitHub', href: 'https://github.com/012802HJoshi' },
  { label: 'LinkedIn', href: linkedIn },
  { label: 'Blog', href: 'https://hashnode.com/@harshitjoshi2002' },
  { label: 'Instagram', href: 'https://www.instagram.com/vryown_personal_chernobyl' },
  { label: 'Spotify', href: 'https://open.spotify.com/user/315ljoxhv7lhxrw36xmvkj4irtzu' },
]

export const footerLinks = [
  {
    title: 'Work',
    links: [
      { label: 'See All Projects', href: '#work' },
      { label: 'Backend', href: '#work' },
      { label: 'Cloud Infrastructure', href: '#work' },
      { label: 'CI/CD Pipelines', href: '#work' },
    ],
  },
  {
    title: 'About',
    links: [
      { label: 'Profile', href: '#about' },
      { label: 'Experience', href: '#about' },
      { label: 'Resume', href: '#resume' },
      { label: 'Hire Me', href: hire.path },
    ],
  },
  {
    title: 'How I Work',
    links: [
      { label: 'Tech Stack', href: '#stack' },
      { label: 'Build Process', href: '#process' },
      { label: 'CI/CD', href: '#process' },
      { label: 'Deployment', href: '#process' },
    ],
  },
]
