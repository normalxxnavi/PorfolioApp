import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiVite,
  SiGit,
  SiPostgresql,
  SiNextdotjs,
  SiExpress,
  SiMongodb,
  SiHtml5,
  SiCss,
  SiPython,
  SiDocker,
  SiRedux,
  SiFigma,
  SiSass,
  SiBootstrap,
  SiMysql,
  SiFirebase,
  SiVuedotjs,
  SiPrisma,
  SiSupabase,
  SiVercel,
  SiDotnet,
  SiAngular,
  SiPhp,
  SiLaravel,
  SiSpring,
  SiN8N,
  SiJson,
  SiXampp,
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa6'
import { TbBrandCSharp } from 'react-icons/tb'
import {
  Code24Regular,
  Database24Regular,
  PlugConnected24Regular,
} from '@fluentui/react-icons'

export const techIcons = {
  react: { Icon: SiReact, color: '#61DAFB', label: 'React' },
  javascript: { Icon: SiJavascript, color: '#F7DF1E', label: 'JavaScript' },
  typescript: { Icon: SiTypescript, color: '#3178C6', label: 'TypeScript' },
  tailwind: { Icon: SiTailwindcss, color: '#06B6D4', label: 'Tailwind CSS' },
  node: { Icon: SiNodedotjs, color: '#5FA04E', label: 'Node.js' },
  vite: { Icon: SiVite, color: '#646CFF', label: 'Vite' },
  git: { Icon: SiGit, color: '#F05032', label: 'Git' },
  postgresql: { Icon: SiPostgresql, color: '#4169E1', label: 'PostgreSQL' },
  nextjs: { Icon: SiNextdotjs, color: '#888888', label: 'Next.js' },
  express: { Icon: SiExpress, color: '#888888', label: 'Express' },
  mongodb: { Icon: SiMongodb, color: '#47A248', label: 'MongoDB' },
  html: { Icon: SiHtml5, color: '#E34F26', label: 'HTML5' },
  css: { Icon: SiCss, color: '#663399', label: 'CSS3' },
  python: { Icon: SiPython, color: '#3776AB', label: 'Python' },
  docker: { Icon: SiDocker, color: '#2496ED', label: 'Docker' },
  redux: { Icon: SiRedux, color: '#764ABC', label: 'Redux' },
  figma: { Icon: SiFigma, color: '#F24E1E', label: 'Figma' },
  sass: { Icon: SiSass, color: '#CC6699', label: 'Sass' },
  bootstrap: { Icon: SiBootstrap, color: '#7952B3', label: 'Bootstrap' },
  mysql: { Icon: SiMysql, color: '#4479A1', label: 'MySQL' },
  firebase: { Icon: SiFirebase, color: '#DD2C00', label: 'Firebase' },
  vue: { Icon: SiVuedotjs, color: '#4FC08D', label: 'Vue.js' },
  prisma: { Icon: SiPrisma, color: '#5A67D8', label: 'Prisma' },
  supabase: { Icon: SiSupabase, color: '#3FCF8E', label: 'Supabase' },
  vercel: { Icon: SiVercel, color: '#888888', label: 'Vercel' },

  // Stack .NET / backend
  dotnet: { Icon: SiDotnet, color: '#512BD4', label: '.NET' },
  aspnet: { Icon: SiDotnet, color: '#512BD4', label: 'ASP.NET' },
  csharp: { Icon: TbBrandCSharp, color: '#9B4F96', label: 'C#' },
  angular: { Icon: SiAngular, color: '#DD0031', label: 'Angular' },
  php: { Icon: SiPhp, color: '#777BB4', label: 'PHP' },
  laravel: { Icon: SiLaravel, color: '#FF2D20', label: 'Laravel' },
  spring: { Icon: SiSpring, color: '#6DB33F', label: 'Spring' },
  java: { Icon: FaJava, color: '#ED8B00', label: 'Java' },
  n8n: { Icon: SiN8N, color: '#EA4B71', label: 'n8n' },
  json: { Icon: SiJson, color: '#888888', label: 'JSON' },
  xampp: { Icon: SiXampp, color: '#FB7A24', label: 'XAMPP' },

  // Bases de datos e integraciones (sin logo oficial: icono genérico)
  sqlserver: { Icon: Database24Regular, color: '#CC2927', label: 'SQL Server' },
  entityframework: {
    Icon: Database24Regular,
    color: '#512BD4',
    label: 'Entity Framework',
  },
  fluentui: { Icon: Code24Regular, color: '#0078D4', label: 'Fluent UI' },
  api: { Icon: PlugConnected24Regular, color: '#0078D4', label: 'API REST' },
}

// Devuelve siempre algo usable, incluso si la clave no existe.
export function getTech(key) {
  return (
    techIcons[key] ?? {
      Icon: Code24Regular,
      color: 'currentColor',
      label: key,
    }
  )
}
