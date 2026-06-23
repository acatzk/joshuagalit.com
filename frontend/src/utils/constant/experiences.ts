export type Company = {
  name: string
  image: string
  position: string
}

export type Experience = {
  id: number
  jobTitle: string
  company: Company
  description: string
  yearFrom: number
  yearTo: number | string
  delay: number
}

export const experiences: Experience[] = [
  {
    id: 1,
    jobTitle: 'Founder & Lead Developer',
    company: {
      name: 'Filipino Reels',
      image: '/images/experience/filipino-reels.svg',
      position: 'Self Employed'
    },
    description: `
      Leading the end-to-end planning, design, and development of <strong>Filipino Reels</strong>, a startup digital media platform. I own the entire product lifecycle—from initial wireframing to production deployment.
      <br />
      <br />I designed the complete UX/UI in <strong>Figma</strong>, created the responsive frontend, and built the admin/editor/viewer studio dashboard. The backend architecture is powered by a high-performance <strong>Hono API</strong>, deployed and hosted on <strong>Cloudflare</strong>.
      <br />
      <br />Additionally, I am currently developing the <strong>Filipino Recap Reels</strong> mobile app using <strong>Flutter</strong> (work-in-progress).
    `,
    yearFrom: 2026,
    yearTo: 'Present',
    delay: 50
  },
  {
    id: 2,
    jobTitle: 'Web Developer / SEO Developer',
    company: {
      name: 'EveryWatch',
      image: '/images/experience/everywatch.svg',
      position: 'Full Time'
    },
    description: `
      From March 4, 2024, to April 2026, I worked as a Web Developer and SEO Developer at EveryWatch. During my 2-year tenure, I was instrumental in driving both frontend and backend development in a fast-paced startup environment.
      <br />
      <br />I specialized in building responsive and performant user interfaces using <strong>Next.js</strong>, while architecting and integrating scalable backend solutions with a <strong>C# .NET API</strong>. I was heavily involved in database design, optimization, and management to ensure data integrity and high performance.
      <br />
      <br />Additionally, I led SEO research and implementation strategies to boost search visibility, managed content systems via headless CMS integration, and streamlined deployment workflows. My role allowed me to exercise a strong business and product mindset, acting as a key startup developer aligning technical engineering with business objectives.
    `,
    yearFrom: 2024,
    yearTo: 2026,
    delay: 100
  },
  {
    id: 3,
    jobTitle: 'Jr. Web Developer',
    company: {
      name: 'Sun Asterisk Philippines',
      image: '/images/experience/sun-asterisk.png',
      position: 'Full Time'
    },
    description: `
      I worked as a Jr. Web Developer at Sun Asterisk Philippines from July 2022 to October
      2023. During this time, I learned a lot about building websites.
      <br />
      <br />I focused on two main areas: frontend (the part of the website users see) and
      backend (the behind-the-scenes technology). For the frontend, I became skilled in
      using Next.js and TypeScript. On the backend, I worked with various technologies like
      Laravel API, Nest.js, Dotnet GraphQL and Ruby on Rails.
      <br />
      <br />I also became experienced in deploying websites using services like AWS Fargate,
      Amplify, and Vercel. Additionally, I took care of maintaining the websites, making
      sure they worked well and looked good on different devices and browsers.
      <br />
      <br />
      My time at  Sun Asterisk taught me a lot about building websites from start to finish, and I&apos;m
      excited to bring this knowledge to new projects.
    `,
    yearFrom: 2022,
    yearTo: 2023,
    delay: 150
  },
  {
    id: 4,
    jobTitle: 'Freelance Web Developer & Video Editor',
    company: {
      name: 'Upwork',
      image: '/images/experience/upwork.png',
      position: 'Freelancer'
    },
    description: `
      I freelanced as a Web Developer and Video Editor on Upwork. Specializing in Premiere Pro, I collaborated on top-rated video projects, with some videos reaching millions of views. Simultaneously, I worked on diverse web development projects, creating responsive and feature-rich websites. 
      <br />
      <br />
      This dual experience enhanced my skills in both fields, allowing me to deliver exceptional results while working closely with clients to meet their unique needs.
    `,
    yearFrom: 2020,
    yearTo: 2022,
    delay: 200
  },
  {
    id: 5,
    jobTitle: 'Data Encoder',
    company: {
      name: 'Conversion Technologies, Inc. - ZM (CTI-ZM)',
      image: '/images/experience/cti-zm.png',
      position: 'Contractual'
    },
    description: `
      After graduating from college, I worked in Manila as a Data Encoder from August 2019 to September 2020. In this role, I focused on entering data accurately and efficiently, typing at a speed of more than 80 words per minute.
      <br />
      <br />
      I paid close attention to details and maintained a high accuracy rate of 95%. This experience honed my skills in fast and precise data entry, making me adept at handling large volumes of information with meticulous care.
    `,
    yearFrom: 2019,
    yearTo: 2020,
    delay: 250
  },
  {
    id: 6,
    jobTitle: 'Technical Support Engineer',
    company: {
      name: 'Northgate Technologies, Inc.',
      image: '/images/experience/northgate.png',
      position: 'Internship'
    },
    description: `
      I completed an internship at Northgate Technologies, Inc. in Makati City as a Technical Support Engineer from July 2018 to February 2019.
      <br />
      <br />
      During this period, I provided on-site technical support, handling tasks such as computer repair, setup, replacement of items, operating system installation, computer assembly and disassembly, and antivirus installation for our partnered clients. This experience significantly enhanced my technical skills in both computer hardware and networking.
    `,
    yearFrom: 2018,
    yearTo: 2019,
    delay: 300
  }
]
