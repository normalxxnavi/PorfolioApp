export const profile = {
  name: 'Javier López Velasco',
  brand: 'JavierDev',
  role: {
    es: 'Desarrollador Full Stack',
    en: 'Full Stack Developer',
  },
  tagline: {
    es: 'Desarrollador .NET en Hexer. Backend y frontend de soluciones empresariales a medida, con foco en aprender y mejorar cada día.',
    en: '.NET developer at Hexer. Backend and frontend of custom enterprise solutions, focused on learning and improving every day.',
  },
  location: 'Montilla, Andalucía (España)',
  email: 'javierlopezvelasco51@gmail.com',
  avatar: '/fotoPerfil.jpg',
  resumeUrl: '/cv.pdf',
  social: {
    github: 'https://github.com/normalxxnavi',
    linkedin: 'https://www.linkedin.com/in/javier-lópez-velasco-8206831b4',
    twitter: '',
  },
}

export const about = {
  paragraphs: {
    es: [
      'Soy Javier López Velasco, desarrollador web tanto frontend como backend. Me considero una persona resolutiva, flexible y con muchas ganas de seguir aprendiendo. He trabajado con una amplia variedad de tecnologías —Java, PHP, .NET, Node.js, React, Angular o SQL Server— que me dan una base sólida en ambos lados.',
      'Actualmente, en Hexer, desarrollo y hago evolucionar Okarion, un ERP empresarial a medida, altamente adaptable y escalable, con .NET, EF Core y JavaScript. Además lidero un proyecto de automatización con n8n, implementando soluciones RPA para la gestión de citas con la toma de decisiones de un modelo de IA.',
      'Anteriormente participé en el desarrollo de MIC (Market in Cloud), una herramienta empresarial de informes y paneles de control en tiempo real (React, Vite.js, Fluent UI v9, Nivo, Moment.js, ExcelJS y pdfmake sobre un backend .NET), donde también guié a un alumno en prácticas.',
      'Me entusiasma afrontar nuevos retos, aportar soluciones creativas y trabajar en entornos colaborativos donde la tecnología y las personas se complementen.',
    ],
    en: [
      'I am Javier López Velasco, a web developer working on both frontend and backend. I consider myself resourceful, flexible and eager to keep learning. I have worked with a wide range of technologies —Java, PHP, .NET, Node.js, React, Angular or SQL Server— giving me a solid foundation on both sides.',
      'At Hexer I currently develop and evolve Okarion, a custom, highly adaptable and scalable enterprise ERP, using .NET, EF Core and JavaScript. I also lead an automation project with n8n, building RPA solutions for appointment management with decision-making powered by an AI model.',
      'Previously I took part in the development of MIC (Market in Cloud), an enterprise tool for real-time reports and dashboards (React, Vite.js, Fluent UI v9, Nivo, Moment.js, ExcelJS and pdfmake on a .NET backend), where I also mentored an intern.',
      'I love taking on new challenges, bringing creative solutions and working in collaborative environments where technology and people complement each other.',
    ],
  },
}

export const skills = [
  { name: 'React', category: 'frontend', icon: 'react' },
  { name: 'Next.js', category: 'frontend', icon: 'nextjs' },
  { name: 'Angular', category: 'frontend', icon: 'angular' },
  { name: 'Tailwind CSS', category: 'frontend', icon: 'tailwind' },
  { name: 'Bootstrap', category: 'frontend', icon: 'bootstrap' },
  { name: 'Fluent UI', category: 'frontend', icon: 'fluentui' },
  { name: 'HTML5', category: 'frontend', icon: 'html' },
  { name: 'CSS3', category: 'frontend', icon: 'css' },
  { name: 'JavaScript', category: 'language', icon: 'javascript' },
  { name: 'TypeScript', category: 'language', icon: 'typescript' },
  { name: 'C#', category: 'language', icon: 'csharp' },
  { name: 'PHP', category: 'language', icon: 'php' },
  { name: 'Java', category: 'language', icon: 'java' },
  { name: '.NET', category: 'backend', icon: 'dotnet' },
  { name: 'ASP.NET', category: 'backend', icon: 'aspnet' },
  { name: 'Laravel', category: 'backend', icon: 'laravel' },
  { name: 'Node.js', category: 'backend', icon: 'node' },
  { name: 'API REST', category: 'backend', icon: 'api' },
  { name: 'SQL Server', category: 'database', icon: 'sqlserver' },
  { name: 'MySQL', category: 'database', icon: 'mysql' },
  { name: 'MongoDB', category: 'database', icon: 'mongodb' },
  { name: 'Entity Framework', category: 'database', icon: 'entityframework' },
  { name: 'Git', category: 'tools', icon: 'git' },
  { name: 'n8n', category: 'tools', icon: 'n8n' },
]

export const experience = [
  {
    role: { es: 'Desarrollador Full Stack .NET', en: 'Full Stack .NET Developer' },
    company: 'Hexer',
    logo: '/hexer.png',
    setup: { es: 'Jornada completa · Híbrido', en: 'Full-time · Hybrid' },
    date: { es: 'ene. 2026 — Actualidad', en: 'Jan 2026 — Present' },
    current: true,
    description: {
      es: 'Desarrollo y evolución de Okarion, un ERP empresarial a medida, altamente adaptable y escalable según las necesidades de cada cliente. Creo, mejoro e integro módulos empresariales con .NET, EF Core, HTML, CSS y JavaScript nativo. Además lidero un proyecto de automatización con n8n: soluciones RPA para la recepción, confirmación, cancelación y modificación de citas, con la toma de decisiones de un modelo de IA.',
      en: 'Development and evolution of Okarion, a custom, highly adaptable and scalable enterprise ERP. I build, improve and integrate business modules with .NET, EF Core, HTML, CSS and vanilla JavaScript. I also lead an automation project with n8n: RPA solutions for receiving, confirming, cancelling and modifying appointments, with decision-making powered by an AI model.',
    },
    tags: ['dotnet', 'csharp', 'entityframework', 'html', 'css', 'javascript', 'n8n', 'git'],
  },
  {
    role: {
      es: 'Desarrollador Full Stack — MIC',
      en: 'Full Stack Developer — MIC',
    },
    company: 'SISCOM Ingeniería',
    logo: '/marketincloud.png',
    setup: { es: 'Jornada completa · Presencial', en: 'Full-time · On-site' },
    date: { es: 'jul. 2024 — dic. 2025', en: 'Jul 2024 — Dec 2025' },
    description: {
      es: 'Desarrollo full stack de MIC (Market in Cloud), herramienta empresarial para generar informes de ventas, análisis y paneles de control con gráficos en tiempo real. Backend en .NET y frontend en React + Vite con Fluent UI v9, Bootstrap y Nivo; exportación a Excel y PDF con ExcelJS y pdfmake.',
      en: 'Full stack development of MIC (Market in Cloud), an enterprise tool for sales reports, analytics and real-time dashboards. .NET backend and a React + Vite frontend with Fluent UI v9, Bootstrap and Nivo; Excel and PDF export with ExcelJS and pdfmake.',
    },
    tags: ['react', 'vite', 'dotnet', 'bootstrap', 'fluentui', 'css'],
  },
  {
    role: {
      es: 'Desarrollador Web (prácticas)',
      en: 'Web Developer (internship)',
    },
    company: 'ITEA High Technology',
    logo: '/itea.png',
    setup: { es: 'Prácticas · Presencial', en: 'Internship · On-site' },
    date: { es: 'abr. 2024 — jun. 2024', en: 'Apr 2024 — Jun 2024' },
    description: {
      es: 'Desarrollo de un dashboard con autenticación por credenciales y visualización de datos en tiempo real mediante gráficos, usando PHP, Angular, SQL Server, XAMPP, ApexCharts, Tabler.io y Toastr.',
      en: 'Development of a dashboard with credential-based authentication and real-time data visualization through charts, using PHP, Angular, SQL Server, XAMPP, ApexCharts, Tabler.io and Toastr.',
    },
    tags: ['php', 'angular', 'sqlserver', 'xampp'],
  },
  {
    role: {
      es: 'Administrador de Sistemas Informáticos',
      en: 'Computer Systems Administrator',
    },
    company: 'SISCOM Ingeniería',
    logo: '/marketincloud.png',
    setup: { es: 'Jornada completa · Presencial', en: 'Full-time · On-site' },
    date: { es: 'jun. 2022 — sept. 2022', en: 'Jun 2022 — Sep 2022' },
    description: {
      es: 'Mantenimiento, actualización y supervisión de la infraestructura informática: servidores Windows/Linux, redes locales, copias de seguridad, soporte técnico a usuarios y administración de servicios en la nube.',
      en: 'Maintenance, updating and monitoring of the IT infrastructure: Windows/Linux servers, local networks, backups, user support and cloud service administration.',
    },
    tags: [],
  },
  {
    role: {
      es: 'Administrador de Sistemas TIC (prácticas)',
      en: 'IT Systems Administrator (internship)',
    },
    company: 'CEIP Virrey del Pino',
    setup: { es: 'Prácticas · Presencial', en: 'Internship · On-site' },
    date: { es: 'mar. 2022 — jun. 2022', en: 'Mar 2022 — Jun 2022' },
    description: {
      es: 'Mantenimiento y optimización de los equipos e infraestructura de red de un centro educativo: resolución de incidencias, configuración de dispositivos, soporte técnico a docentes y administración de redes locales.',
      en: 'Maintenance and optimization of the equipment and network infrastructure of a school: incident resolution, device configuration, technical support to teachers and local network administration.',
    },
    tags: [],
  },
]

export const projects = [
  {
    title: 'MIC — Market in Cloud',
    company: 'SISCOM Ingeniería',
    companyLogo: '/marketincloud.png',
    description: {
      es: 'Herramienta empresarial de informes de ventas y paneles de control con gráficos e indicadores en tiempo real. Backend en .NET y frontend en React + Vite con Fluent UI v9, Bootstrap y Nivo, con exportación a Excel y PDF.',
      en: 'Enterprise tool for sales reports and dashboards with real-time charts and KPIs. .NET backend and a React + Vite frontend with Fluent UI v9, Bootstrap and Nivo, with Excel and PDF export.',
    },
    tags: ['react', 'vite', 'dotnet', 'fluentui', 'bootstrap', 'css'],
    demoUrl: '',
    repoUrl: '',
  },
  {
    title: 'Dashboard de datos en tiempo real',
    company: 'ITEA High Technology',
    companyLogo: '/itea.png',
    description: {
      es: 'Panel de control con autenticación por credenciales y visualización de datos en tiempo real mediante gráficos, desarrollado con PHP, Angular y SQL Server.',
      en: 'Control panel with credential-based authentication and real-time data visualization through charts, built with PHP, Angular and SQL Server.',
    },
    tags: ['php', 'angular', 'sqlserver', 'xampp'],
    demoUrl: '',
    repoUrl: '',
  },
  {
    title: 'Tienda de Cortinas',
    company: 'Proyecto personal',
    companyLogo: '',
    description: {
      es: 'Tienda web de cortinas con catálogo de productos y diseño responsive, desarrollada con Vite, React y Tailwind CSS (componentes de Flowbite).',
      en: 'Curtain web store with a product catalog and responsive design, built with Vite, React and Tailwind CSS (Flowbite components).',
    },
    tags: ['vite', 'react', 'tailwind'],
    demoUrl: '',
    repoUrl: 'https://github.com/normalxxnavi/tienda-cortinas-sifotronicas',
  },
  {
    title: 'Gestión Hospitalaria',
    company: 'Proyecto personal',
    companyLogo: '',
    description: {
      es: 'Aplicación de gestión hospitalaria con autenticación social (Google, GitHub, GitLab y Spotify) mediante NextAuth v5 y operaciones CRUD completas, construida con Next.js.',
      en: 'Hospital management app with social authentication (Google, GitHub, GitLab and Spotify) via NextAuth v5 and full CRUD operations, built with Next.js.',
    },
    tags: ['nextjs', 'react', 'javascript'],
    demoUrl: '',
    repoUrl: 'https://github.com/normalxxnavi/Hospital-Sifotronica',
  },
  {
    title: 'Rick & Morty API',
    company: 'Proyecto personal',
    companyLogo: '/rickmorty.png',
    description: {
      es: 'Explorador de personajes de Rick y Morty consumiendo su API pública con JavaScript nativo (fetch), HTML5 y CSS3, sin frameworks.',
      en: 'Rick and Morty character explorer consuming its public API with vanilla JavaScript (fetch), HTML5 and CSS3, no frameworks.',
    },
    tags: ['javascript', 'html', 'css'],
    demoUrl: 'https://rick-and-morty-api-iota-brown.vercel.app',
    repoUrl: 'https://github.com/normalxxnavi/rick-and-morty-api',
  },
]

export const education = [
  {
    title: {
      es: 'CFGS Desarrollo de Aplicaciones Web (DAW)',
      en: 'Higher Degree in Web Application Development',
    },
    institution: 'IES Inca Garcilaso',
    date: '2022 — 2024',
  },
  {
    title: {
      es: 'CFGS Administración de Sistemas Informáticos en Red (ASIR)',
      en: 'Higher Degree in Network Systems Administration',
    },
    institution: 'IES Luis Carrillo de Sotomayor',
    date: '2020 — 2022',
  },
  {
    title: {
      es: 'CFGM Sistemas Microinformáticos y Redes (SMR)',
      en: 'Technical Degree in Microcomputer Systems and Networks',
    },
    institution: 'IES Inca Garcilaso',
    date: '2018 — 2020',
  },
  {
    title: {
      es: 'Educación Secundaria Obligatoria (ESO)',
      en: 'Compulsory Secondary Education',
    },
    institution: 'IES Emilio Canalejo',
    date: '2014 — 2018',
  },
]

export const certifications = [
  {
    title: 'Claude Code in Action',
    issuer: 'Anthropic',
    date: '2026',
    url: 'https://verify.skilljar.com/c/heas8iko7ftm',
  },
  {
    title: 'Curso de Git',
    issuer: 'OpenWebinars',
    date: '2024',
    url: 'https://openwebinars.net/certificado/FwEl?type=png',
  },
  {
    title: 'Desarrollo Web Moderno con Laravel',
    issuer: 'OpenWebinars',
    date: '2024',
    url: 'https://openwebinars.net/certificado/7oTN?type=png',
  },
  {
    title: 'Curso de PHP: Ampliando conceptos',
    issuer: 'OpenWebinars',
    date: '2024',
    url: 'https://openwebinars.net/certificado/qfmE?type=png',
  },
  {
    title: 'Curso de PHP para principiantes',
    issuer: 'OpenWebinars',
    date: '2024',
    url: 'https://openwebinars.net/certificado/I6NU?type=png',
  },
  {
    title: 'Introducción a Spring Framework',
    issuer: 'OpenWebinars',
    date: '2024',
    url: 'https://openwebinars.net/certificado/zTqN?type=png',
  },
  {
    title: 'Introducción a administración de sistemas NGINX',
    issuer: 'OpenWebinars',
    date: '2024',
    url: 'https://openwebinars.net/certificado/8Cn6?type=png',
  },
  {
    title: 'JavaScript: Fundamentos',
    issuer: 'OpenWebinars',
    date: '2024',
    url: 'https://openwebinars.net/certificado/tZ7o?type=png',
  },
  {
    title: 'Creación y administración de Base de Datos',
    issuer: 'OpenWebinars',
    date: '2022',
    url: 'https://openwebinars.net/certificado/NnKL9?type=png',
  },
  {
    title: 'Curso de PowerShell',
    issuer: 'OpenWebinars',
    date: '2021',
    url: 'https://openwebinars.net/certificado/BXYpw?type=png',
  },
  {
    title: 'Curso de IPv6',
    issuer: 'OpenWebinars',
    date: '2021',
    url: 'https://openwebinars.net/certificado/ZJlJM?type=png',
  },
  {
    title: 'Redes TCP/IP',
    issuer: 'OpenWebinars',
    date: '2021',
    url: 'https://openwebinars.net/certificado/2JQGj?type=png',
  },
  {
    title: 'HTML5 y CSS3',
    issuer: 'OpenWebinars',
    date: '2021',
    url: 'https://openwebinars.net/certificado/KnlPj?type=png',
  },
  {
    title: 'Introducción a la programación',
    issuer: 'OpenWebinars',
    date: '2021',
    url: 'https://openwebinars.net/certificado/136dB?type=png',
  },
  {
    title: 'Onboarding Becas OpenWebinars',
    issuer: 'OpenWebinars',
    date: '2021',
    url: 'https://openwebinars.net/certificado/bbNaM?type=png',
  },
]

export const navLinks = [
  { key: 'nav.inicio', href: '#inicio', icon: 'home' },
  { key: 'nav.sobreMi', href: '#sobre-mi', icon: 'person' },
  { key: 'nav.skills', href: '#skills', icon: 'skills' },
  { key: 'nav.experiencia', href: '#experiencia', icon: 'experience' },
  { key: 'nav.proyectos', href: '#proyectos', icon: 'projects' },
  { key: 'nav.formacion', href: '#formacion', icon: 'education' },
  { key: 'nav.contacto', href: '#contacto', icon: 'contact' },
]
