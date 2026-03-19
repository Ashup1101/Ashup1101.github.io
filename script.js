const resumeUrl =
  "https://b7718fad-f369-4b0b-9a96-8de1aeb91831.filesusr.com/ugd/5ca6a1_693eb80b239141b28e301bc653de8a86.pdf";

const iconMap = {
  email: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 6.75A2.75 2.75 0 0 1 5.75 4h12.5A2.75 2.75 0 0 1 21 6.75v10.5A2.75 2.75 0 0 1 18.25 20H5.75A2.75 2.75 0 0 1 3 17.25V6.75Zm2.1-.25 6.9 5.14 6.9-5.14H5.1Zm13.4 11a.25.25 0 0 0 .25-.25V8.39l-6.01 4.48a1.25 1.25 0 0 1-1.49 0L5.25 8.39v8.86c0 .14.11.25.25.25h13Z"/>
    </svg>
  `,
  resume: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.75 3A2.75 2.75 0 0 0 5 5.75v12.5A2.75 2.75 0 0 0 7.75 21h8.5A2.75 2.75 0 0 0 19 18.25V8.56a2.75 2.75 0 0 0-.8-1.95l-2.81-2.8A2.75 2.75 0 0 0 13.44 3H7.75Zm0 1.5h5v3.25A1.25 1.25 0 0 0 14 9h3.5v9.25c0 .69-.56 1.25-1.25 1.25h-8.5c-.69 0-1.25-.56-1.25-1.25V5.75c0-.69.56-1.25 1.25-1.25Zm6.5.31 2.94 2.94H14.25V4.81ZM8.5 12a.75.75 0 0 1 .75-.75h5.5a.75.75 0 0 1 0 1.5h-5.5A.75.75 0 0 1 8.5 12Zm0 3.5a.75.75 0 0 1 .75-.75h5.5a.75.75 0 0 1 0 1.5h-5.5a.75.75 0 0 1-.75-.75Z"/>
    </svg>
  `,
  github: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.51 2.87 8.34 6.84 9.69.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.21-3.37-1.21-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .08 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.09 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.85c.85 0 1.71.12 2.51.36 1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.96-2.34 4.82-4.58 5.08.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"/>
    </svg>
  `,
  linkedin: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A2.01 2.01 0 1 0 5.3 7.02 2.01 2.01 0 0 0 5.25 3ZM20 12.85c0-3.16-1.69-4.63-3.94-4.63-1.82 0-2.63 1-3.08 1.7V8.5H9.6c.05.95 0 11.5 0 11.5h3.38v-6.42c0-.34.03-.68.13-.92.27-.68.87-1.39 1.88-1.39 1.32 0 1.85 1.05 1.85 2.58V20h3.38v-7.15Z"/>
    </svg>
  `,
  instagram: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.25 2h9.5A5.25 5.25 0 0 1 22 7.25v9.5A5.25 5.25 0 0 1 16.75 22h-9.5A5.25 5.25 0 0 1 2 16.75v-9.5A5.25 5.25 0 0 1 7.25 2Zm0 1.5A3.75 3.75 0 0 0 3.5 7.25v9.5a3.75 3.75 0 0 0 3.75 3.75h9.5a3.75 3.75 0 0 0 3.75-3.75v-9.5a3.75 3.75 0 0 0-3.75-3.75h-9.5Zm9.88 2.12a1.12 1.12 0 1 1 0 2.25 1.12 1.12 0 0 1 0-2.25ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5A3.5 3.5 0 1 0 12 15.5 3.5 3.5 0 0 0 12 8.5Z"/>
    </svg>
  `,
};

const skillIconMap = {
  python: `<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#3776AB" d="M31.8 7c-13.3 0-12.5 5.8-12.5 5.8v6h12.7v1.8H14.3S6 19.7 6 32.3c0 12.6 7.3 12.1 7.3 12.1h4.4v-6.2s-.2-7.3 7.2-7.3h12.5s7 .1 7-6.8V13.9S45.3 7 31.8 7Zm-7 4.1a2.4 2.4 0 1 1 0 4.8 2.4 2.4 0 0 1 0-4.8Z"/><path fill="#FFD343" d="M32.2 57c13.3 0 12.5-5.8 12.5-5.8v-6H32v-1.8h17.7s8.3.9 8.3-11.7c0-12.6-7.3-12.1-7.3-12.1h-4.4v6.2s.2 7.3-7.2 7.3H26.6s-7-.1-7 6.8v10.2S18.7 57 32.2 57Zm7-4.1a2.4 2.4 0 1 1 0-4.8 2.4 2.4 0 0 1 0 4.8Z"/></svg>`,
  r: `<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="30" cy="32" rx="22" ry="15" fill="#c7d2e3"/><ellipse cx="30" cy="32" rx="15" ry="9.5" fill="#9fb0c9"/><path fill="#276dc3" d="M37 22c9.5 0 17 4.5 17 10s-7.5 10-17 10h-4l8-8-8-12h4Z"/></svg>`,
  java: `<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#ea6b20" d="M35 10c3 3-3 5.8-3 8.7 0 1.8 1.3 3 3.8 4.4-6.7-1.2-9.6-5-6.5-8.9 2.5-3.2 6.4-3.4 5.7-4.2Zm-8 18c-7.8 4.3 3.9 6.4 10.5 6.2 6.3-.2 9.8-1.8 9.8-1.8-.8 1.3-3.2 2.9-5.5 3.7-7.6 2.5-22.3 1.4-18.1-4.6.5-.7 1.7-2.1 3.3-3.5Zm21.8 2.2c3.2 1.7 2.7 6-.1 8.5-5 4.5-20.6 5.9-30.1 2.2 3.4.5 7 .8 10.8.8 11.8 0 18.9-3.3 18.9-7.1 0-1.1-.6-2.1-1.8-3.1.8.2 1.6.4 2.3.7Z"/></svg>`,
  cpp: `<svg viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,6 52,17 52,47 32,58 12,47 12,17" fill="#659ad2"/><path fill="#fff" d="M28 22a10 10 0 1 0 0 20v-4.5a5.5 5.5 0 1 1 0-11V22Zm10 8h-2.2v-2.2h-2.1V30h-2.2v2.1h2.2v2.2h2.1v-2.2H38V30Zm7 0h-2.2v-2.2h-2.1V30H38.5v2.1h2.2v2.2h2.1v-2.2H45V30Z"/></svg>`,
  sql: `<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="14" rx="18" ry="8" fill="#f5c242"/><path d="M14 14v13c0 4.4 8.1 8 18 8s18-3.6 18-8V14" fill="#f5c242"/><path d="M14 27v13c0 4.4 8.1 8 18 8s18-3.6 18-8V27" fill="#ffd766"/><path d="M14 40v10c0 4.4 8.1 8 18 8s18-3.6 18-8V40" fill="#ffe89a"/></svg>`,
  openai: `<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#12131a" d="M31.9 8.5a11 11 0 0 1 10 6.4l8.4 4.8a11 11 0 0 1 5.6 12.2l.1.1a11 11 0 0 1-5.6 12.3l-8.4 4.8A11 11 0 0 1 23.5 55l-8.4-4.8A11 11 0 0 1 9.5 38l-.1-.1a11 11 0 0 1 5.6-12.3l8.4-4.8a11 11 0 0 1 8.5-12.3Zm-.1 7.2a4.5 4.5 0 0 0-4.4 3.8l-.2 1.3-6.5 3.7a4.5 4.5 0 0 0-2.2 5l.3 1.3-3 5.2a4.5 4.5 0 0 0 1.5 6.2l1.1.7v7.5a4.5 4.5 0 0 0 4.4 4.5h1.3l6.5 3.7a4.5 4.5 0 0 0 6.4-1.7l.6-1.2h6a4.5 4.5 0 0 0 4.4-4.5v-1.3l6.5-3.7a4.5 4.5 0 0 0 1.6-6.2l-.6-1.1 3-5.2a4.5 4.5 0 0 0-1.6-6.2l-1.1-.7V23.6a4.5 4.5 0 0 0-4.4-4.5h-1.3L37.4 15a4.5 4.5 0 0 0-5.6.7Z"/></svg>`,
  langchain: `<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#25c18d" d="M12 18h18v10H22v8h18V18h12v28H34v-8H16V18h-4Z"/><path fill="#0c7f59" d="M34 46h18V36h-8v-8h8V18h4v28H38v8H12V44h22z"/></svg>`,
  pytorch: `<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#ee4c2c" d="M39.5 11.5a18 18 0 1 0 12.7 30.7l-4-4A12.4 12.4 0 1 1 39.5 17v8.2l12-11.9-12-12V11.5Z"/></svg>`,
  tensorflow: `<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#ff6f00" d="M32 6 10 18.5v27L20 51V24.3l12-6.7 12 6.7V51l10-5.5v-27L32 6Zm0 16.4-8 4.4V58l8 4.5 8-4.5V26.8l-8-4.4Z"/></svg>`,
  powerbi: `<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#f2c811" d="M12 42a4 4 0 0 1 4-4h4v18h-4a4 4 0 0 1-4-4V42Zm12-10a4 4 0 0 1 4-4h4v28h-8V32Zm12-12a4 4 0 0 1 4-4h4v40h-8V20Zm12 7a4 4 0 0 1 4-4h4v33h-8V27Z"/></svg>`,
  tableau: `<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#e97627" d="M29 6h6v10h-6zM29 48h6v10h-6zM6 29h10v6H6zM48 29h10v6H48z"/><path fill="#4e79a7" d="M22 22h8v8h-8zM34 22h8v8h-8zM22 34h8v8h-8zM34 34h8v8h-8z"/><path fill="#d33f49" d="M29 18h6v28h-6zM18 29h28v6H18z"/></svg>`,
  aws: `<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#232f3e" d="M16 40.5c9.3 7 22.7 10.8 34.7 10.8 3.1 0 6.2-.2 9.3-.7-2.3 3.4-7.1 6.1-12 7.3-17.3 4.3-34.4-1.5-42.8-11.5-.6-.7-.1-1.7.8-1.2Z"/><path fill="#ff9900" d="M50.2 49.7c1.3-1 3.1-2.8 3.4-4.1.1-.4-.2-.6-.6-.6-1 0-2.5.6-3.5 1.2l-1.2-1.8c1.9-1.4 4.9-2.2 6.7-1.9 1 .2 1.9.8 2.1 1.9.4 2.1-1.1 4.6-2.6 6.2l-4.3-.9Z"/></svg>`,
  databricks: `<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#ff3621" d="M32 9 10 20.8 32 33l22-12.2L32 9Zm0 20.6L10 41.8 32 54l22-12.2-22-12.2Z"/><path fill="#c81e11" d="M10 26.3 32 38.5l22-12.2v8.4L32 46.9 10 34.7v-8.4Z"/></svg>`,
  pinecone: `<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#0f8b8d" d="M32 8c10 0 18 8 18 18 0 12.4-9.7 23.8-18 30-8.3-6.2-18-17.6-18-30 0-10 8-18 18-18Zm0 9c-5 0-9 4-9 9 0 7 5.7 13.7 9 16.8 3.3-3.1 9-9.8 9-16.8 0-5-4-9-9-9Z"/></svg>`,
  neo4j: `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="18" cy="18" r="7" fill="#4dd0e1"/><circle cx="46" cy="18" r="7" fill="#80deea"/><circle cx="18" cy="46" r="7" fill="#26c6da"/><circle cx="46" cy="46" r="7" fill="#00acc1"/><path stroke="#087f8c" stroke-width="4" fill="none" d="M23 18h16M18 23v16M46 23v16M23 46h16M23 23l18 18M41 23 23 41"/></svg>`,
  langgraph: `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="18" cy="18" r="6" fill="#3b82f6"/><circle cx="46" cy="18" r="6" fill="#22c55e"/><circle cx="18" cy="46" r="6" fill="#f59e0b"/><circle cx="46" cy="46" r="6" fill="#8b5cf6"/><path stroke="#334155" stroke-width="4" fill="none" d="M24 18h16M18 24v16M46 24v16M24 46h16M24 24l16 16"/></svg>`,
  docker: `<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#2496ed" d="M22 22h6v6h-6zm7 0h6v6h-6zm7 0h6v6h-6zm-14 7h6v6h-6zm7 0h6v6h-6zm7 0h6v6h-6zm8 2c1.7.2 4-.3 5.7-1.9 0 0 1.2 5.1-2 8.5-1.5 1.6-3.8 2.4-6.9 2.4H23.6c-6.7 0-12.1-5.4-12.1-12.1h32.4z"/></svg>`,
  githubactions: `<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#2088ff" d="M32 8 14 18v28l18 10 18-10V18L32 8Zm0 8.2 9.8 5.5v10.9c0 6.6-3.5 12.6-9.8 16.2-6.3-3.6-9.8-9.6-9.8-16.2V21.7L32 16.2Z"/><path fill="#fff" d="M29 24h6v7h5v6h-5v7h-6v-7h-5v-6h5z"/></svg>`,
  mongodb: `<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#13aa52" d="M32 8c4 9.5 12 15 12 27.2 0 8.2-4.3 14.5-12 20.8-7.7-6.3-12-12.6-12-20.8C20 23 28 17.5 32 8Z"/><path fill="#a6d8b8" d="M32 13v35.5c-4-3.7-6.5-7.5-6.5-13.3C25.5 28.5 28.6 21.6 32 13Z"/></svg>`,
  postgresql: `<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#336791" d="M25 17c-7 0-12 4.9-12 12.7 0 5.5 2.2 9.6 6.6 12.8v8.5c0 2.4 2.8 3.7 4.7 2.2l4.2-3.3c1.2.2 2.3.3 3.5.3 10.5 0 19-7.4 19-16.6S42.5 17 32 17c-2.3 0-4.8.4-7 .9Z"/><path fill="#fff" d="M27 27c2.5-2.5 7.9-3.2 11 .2 1.5 1.7 1.7 4.4.3 6.5-1.4 2.2-4.2 3.4-7 3.6 1.7 1 2.6 2.7 3 4.7h-4c-.8-3.8-2.6-5.6-5.3-7v7h-4V27.8c1.9-.5 4.1-.8 6-.8Zm-2 3.3v5c3.2.2 7.7-.8 7.8-4.1.1-3.2-4.5-3.1-7.8-.9Z"/></svg>`,
  mysql: `<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#00758f" d="M13 38c4.2-7.6 10.8-12.6 18.9-15.6 6.4-2.4 13.5-3 19.1-1.1-6.4.5-11.4 3.7-15.7 8.7 2.6 0 5 1 6.5 2.8 5.6-.7 9.3 2.2 10.2 6.9-2.7-2-6-2.4-8.8-1.3-.2 5.5-3.5 10.7-10.5 14-1.3-3.8-3.6-7.3-6.8-10.4-2.4 1-4.9 1.2-7.4.6 2.6-1.4 4.5-3.2 5.8-5.3-3.6.5-7.5-.6-11.3-4.3Z"/></svg>`,
  snowflake: `<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#29b5e8" d="M29 8h6v14l12.1-7 3 5.2-12.1 7 12.1 7-3 5.2L35 32v14h-6V32L16.9 39.4l-3-5.2 12.1-7-12.1-7 3-5.2L29 22z"/></svg>`,
  kafka: `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="12" r="5" fill="#231f20"/><circle cx="18" cy="32" r="5" fill="#231f20"/><circle cx="46" cy="32" r="5" fill="#231f20"/><circle cx="32" cy="52" r="5" fill="#231f20"/><path stroke="#231f20" stroke-width="4" fill="none" d="M32 17v30M23 32h18M21.5 28.5 28 19M42.5 28.5 36 19M21.5 35.5 28 45M42.5 35.5 36 45"/></svg>`,
  airflow: `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="#017cee"/><path fill="#fff" d="M44 35.5c0 6.6-5.4 12-12 12-5.8 0-10.7-4.1-11.8-9.7h5.7a6.7 6.7 0 1 0 0-11.6h-5.7c1.1-5.6 6-9.7 11.8-9.7 6.6 0 12 5.4 12 12h-8.5l11 11 11-11H44Z"/></svg>`,
  chromadb: `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="#111"/><circle cx="32" cy="32" r="13" fill="none" stroke="#9ae65b" stroke-width="5"/><circle cx="45" cy="32" r="4" fill="#9ae65b"/></svg>`,
  faiss: `<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#3f7de8" d="M14 12h36v8H22v10h22v8H22v14h-8z"/><circle cx="48" cy="44" r="8" fill="#8ab4ff"/></svg>`,
  vectordb: `<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#7c4dff" d="M32 8 10 20v24l22 12 22-12V20L32 8Zm0 8.4L45 23v18L32 47.6 19 41V23l13-6.6Z"/><path fill="#fff" d="m25 35 5-8 4 6 5-8 4 14h-4l-1.5-5-3.4 5-4-6-2.6 4H25Z"/></svg>`,
  mcp: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="14" width="44" height="36" rx="8" fill="#0f172a"/><path fill="#60a5fa" d="M18 40V24h4l6 8 6-8h4v16h-4v-9.6L28 38l-6-7.6V40zm24 0V24h4v16z"/></svg>`,
};

const portfolioData = {
  name: "actionable decisions.",
  displayName: "Ashlesh Upganlawar",
  role: "AI Engineer and Data Scientist",
  focus: "Generative AI, ML systems, analytics, and decision-focused reporting",
  location: "Bloomington, Indiana, USA",
  profileImage:
    "https://static.wixstatic.com/media/5ca6a1_a4ebacb28e4945d3905e32b6d524b666~mv2.png/v1/crop/x_0,y_0,w_768,h_1022/fill/w_410,h_546,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Gemini_Generated_Image_39vm3d39vm3d39vm.png",
  title:
    "I’m Ashlesh Upganlawar, a data science master's student at Indiana University Bloomington with a recent AI-focused skill upgrade across LLM workflows, deep learning, NLP, and applied machine learning. I build AI and data products that turn complex information into usable decisions.",
  about:
    "My work now sits at the intersection of AI engineering, machine learning, and analytics. I enjoy taking messy source data, building reliable pipelines, training useful models, and turning those systems into dashboards, tools, and workflows that teams can actually use.",
  contact:
    "I'm currently exploring AI Engineer, ML Engineer, Data Scientist, and advanced analytics opportunities where I can work across AI applications, data pipelines, modeling, experimentation, and stakeholder-facing delivery.",
  email: "ashleshupganlawar@gmail.com",
  resumeUrl,
  facts: [
    "MS Data Science, Indiana University Bloomington",
    "AI engineering, analytics, and ML systems",
    "Data platforms, dashboards, and decision support",
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/Ashleshupganlawar" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ashlesh-upganlawar/" },
    { label: "Instagram", href: "https://www.instagram.com/ashlesh_upganlawar/" },
  ],
  skills: [
    "Python",
    "SQL",
    "LLMs",
    "Transformers",
    "RAG",
    "OpenAI API",
    "LangChain",
    "LangGraph",
    "FAISS",
    "Pinecone",
    "ChromaDB",
    "Vector Databases",
    "Hybrid Search",
    "Similarity Search",
    "Prompt Engineering",
    "Agentic AI",
    "Multi-Agent Systems",
    "Embeddings",
    "Tool Calling",
    "Function Calling",
    "State Management",
    "PyTorch",
    "TensorFlow",
    "Databricks",
    "Spark",
    "BigQuery",
    "Snowflake",
    "Neo4j",
    "Knowledge Graphs",
    "Power BI",
    "Data Engineering",
    "MCP",
    "A2A",
  ],
  projects: [
    {
      category: "AI Product",
      year: "2026",
      title: "Career Intel Assistant",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
      description:
        "Developed a full-stack AI job intelligence assistant that combines resume parsing, hybrid job matching, retrieval-augmented generation, and conversational search in one workflow.",
      highlights: [
        "Built a resume-aware AI assistant in Python and Streamlit that parses candidate profiles, fetches and ranks jobs, and delivers follow-up support through a conversational UI.",
        "Implemented a hybrid job-matching engine that combines lexical scoring and semantic similarity to personalize job recommendations from uploaded resumes.",
        "Designed a retrieval-augmented pipeline using FAISS and curated company data to ground responses in company culture, hiring process, and interview context.",
        "Developed threaded conversation persistence and artifact storage for resumes, jobs, and match outputs to support follow-up queries and reproducible workflows.",
      ],
      tags: ["Python", "Streamlit", "OpenAI", "FAISS", "RAG", "Hybrid Search"],
      href: "https://github.com/Ashleshupganlawar/career-intel-assistant",
      linkLabel: "View GitHub",
    },
    {
      category: "Healthcare Data",
      year: "2025",
      title: "Microbiome Data Integration",
      image:
        "https://static.wixstatic.com/media/nsplsh_a1f2b6b3e8f244d5b29d379057b13086~mv2.jpg/v1/crop/x_1338,y_0,w_2449,h_5100/fill/w_388,h_612,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Image%20by%20CDC.jpg",
      description:
        "Built a clean, analysis-ready metadata layer for multi-cohort microbiome studies.",
      highlights: [
        "Combined cohort spreadsheets into a single master metadata table with consistent subject IDs, disease flags, diagnosis criteria, and sampling fields.",
        "Ran EDA to check class balance, missingness, and distributions, then standardized categories and inconsistent labels.",
        "Designed schema and join keys so R users could plug the metadata directly into diversity and power analysis workflows.",
      ],
      tags: ["Python", "R", "Excel", "Git"],
      href: "https://github.com/Ashleshupganlawar",
      linkLabel: "Browse GitHub",
    },
    {
      category: "Public Policy Analytics",
      year: "2025",
      title: "Community Solar Adoption & County Economic Trends",
      image:
        "https://static.wixstatic.com/media/5ca6a1_e6a395c003884c7db2564a6e6b5ca40f~mv2.png/v1/crop/x_0,y_0,w_2558,h_1371/fill/w_830,h_446,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/dashboard.png",
      description:
        "Analyzed how solar adoption aligns with wage and industry trends across counties.",
      highlights: [
        "Compared county-level solar activity with wage and industry data from public sources.",
        "Built KPI views for 5-year absolute and percent change so non-technical stakeholders can quickly spot leading and lagging counties.",
        "Created an interactive dashboard with county, industry, and time-frame filters for exploration.",
      ],
      tags: ["SQL", "Tableau", "Power BI", "KPI Design"],
      href: resumeUrl,
      linkLabel: "View details",
    },
    {
      category: "NLP",
      year: "2025",
      title: "Gun Control Discourse Analysis (Reddit - India vs USA)",
      image:
        "https://static.wixstatic.com/media/11062b_01034ce8a63f43c383f363808a901087~mv2.jpg/v1/crop/x_1694,y_0,w_2435,h_3840/fill/w_388,h_564,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Shotgun%20Ammunition%20Loading.jpg",
      description:
        "Used NLP and analytics to compare themes and sentiment in gun control discussions.",
      highlights: [
        "Collected and cleaned Reddit comments from India and the USA with tokenization, stopword removal, and lemmatization.",
        "Generated TF-IDF and n-gram features, then used LDA topic modeling to identify recurring themes.",
        "Trained a sentiment classifier and compared tone and dominant themes across countries.",
      ],
      tags: ["Python", "scikit-learn", "LDA", "SVM"],
      href: "https://github.com/Ashleshupganlawar",
      linkLabel: "Browse GitHub",
    },
    {
      category: "Medical Imaging",
      year: "2024",
      title: "Alzheimer's MRI Classification",
      image:
        "https://static.wixstatic.com/media/5ca6a1_5cbe8c02e9f64c45a5170759e7ac3c89~mv2.png/v1/crop/x_52,y_0,w_765,h_882/fill/w_578,h_666,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/fig3.png",
      description:
        "Analyzed MRI image data and built a CNN classifier for Alzheimer's detection.",
      highlights: [
        "Prepared a labeled MRI dataset with healthy and Alzheimer's stages while keeping subject-level separation in splits.",
        "Applied preprocessing and augmentation such as resize, normalization, flips, and rotations.",
        "Evaluated the CNN with accuracy, precision, recall, and confusion matrices, then reviewed misclassified scans.",
      ],
      tags: ["Python", "TensorFlow", "PyTorch", "NumPy"],
      href: "https://github.com/Ashleshupganlawar",
      linkLabel: "Browse GitHub",
    },
    {
      category: "Time Series",
      year: "2024",
      title: "Stock Forecasting (Hybrid CNN + LSTM)",
      image:
        "https://static.wixstatic.com/media/5ca6a1_e58801ff6e674f329064a10ae8b2ebb8~mv2.png/v1/crop/x_456,y_0,w_1363,h_1566/fill/w_694,h_816,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Screenshot%202025-12-10%20at%209_41_52%E2%80%AFPM.png",
      description:
        "Modeled stock price time series with a hybrid deep learning architecture.",
      highlights: [
        "Pulled and cleaned historical stock data, created sliding windows, and engineered return and volatility features.",
        "Built a hybrid CNN + LSTM model to capture short-term patterns and longer sequence trends.",
        "Compared against baseline approaches with RMSE, MAE, and directional accuracy, then visualized predicted vs actual behavior.",
      ],
      tags: ["Python", "LSTM", "CNN", "Pandas"],
      href: "https://github.com/Ashleshupganlawar",
      linkLabel: "Browse GitHub",
    },
    {
      category: "Computer Vision",
      year: "2024",
      title: "Automated Food Calorie Estimation (CNN)",
      image:
        "https://static.wixstatic.com/media/11062b_ec433d2e054d45a99f75bd2073c51817~mv2.jpg/v1/crop/x_1083,y_0,w_2835,h_3333/fill/w_526,h_728,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Healthy%20Meal%20Tracking.jpg",
      description:
        "Estimated meal calorie ranges from images using computer vision.",
      highlights: [
        "Worked with a food-image dataset containing dish labels and calorie values or ranges.",
        "Preprocessed images, built train-validation-test sets, and experimented with CNN architectures and hyperparameters.",
        "Created predicted-vs-actual visuals to make model behavior easier for non-technical users to interpret.",
      ],
      tags: ["Python", "OpenCV", "TensorFlow", "PyTorch"],
      href: "https://github.com/Ashleshupganlawar",
      linkLabel: "Browse GitHub",
    },
  ],
  publications: [
    {
      title: "A Novel Model to gain Internet Anonymity using Elastic Cloud Computing",
      description:
        "IEEE conference publication exploring a model for improving internet anonymity using elastic cloud computing.",
      meta: "IEEE | 2022",
      details:
        "Published in the 2022 International Conference on Electrical, Electronics, Communication and Reproduction. DOI: 10.1109/ICERECT56837.2022.10060786.",
      href: "https://ieeexplore.ieee.org/document/10060786/",
    },
  ],
  timeline: [
    {
      period: "May 2025 - Present",
      title: "Data Analyst",
      organization: "Heartland Community Network",
      location: "Remote (Indiana, USA)",
      summary:
        "Built workforce analytics assets for Indiana counties, connecting BigQuery layers, KPI definitions, and dashboards while keeping the work grounded in production-ready data systems.",
      sections: [
        {
          title: "Key work",
          points: [
            "Worked with a small cross-functional team to build a county-level Workforce Data Library for Indiana spanning earnings, employment, education, establishments, commuting, and population trends.",
            "Owned the Average Earnings by Industry KPI by reviewing BigQuery staging and core layers, joining county tables, cleaning numeric fields, and delivering analysis-ready datasets.",
            "Designed and published a Tableau dashboard comparing 2019 vs 2023 average earnings by industry and county with KPI cards, filters, and interactive charts.",
          ],
        },
      ],
    },
    {
      period: "January 2025 - August 2025",
      title: "Data Analyst",
      organization: "Indiana University",
      location: "Bloomington, Indiana, USA",
      summary:
        "Contributed across sports analytics and clinical analytics projects, working on ETL, predictive modeling, NLP pipelines, and stakeholder-facing AI-assisted decision tools.",
      sections: [
        {
          title: "Sports analytics",
          points: [
            "Helped design cloud ETL workflows in Python and SQL to pull NCAA and NIL data into AWS, transform it with dbt and scheduling tools, and expose it in a star-schema warehouse.",
            "Improved schema design, indexing, and table partitioning so complex player performance and transfer-history queries supported interactive dashboard use.",
            "Built features and models that estimate transfer impact and roster value, surfaced through Power BI what-if dashboards for roster and contract decisions.",
          ],
        },
        {
          title: "Clinical analytics",
          points: [
            "Worked with CRA and CRM-style patient data, cleaning and matching records into a consistent structure for Databricks and Azure analysis environments.",
            "Implemented NLP pipelines with spaCy and TF-IDF, then trained Logistic Regression, Random Forest, and XGBoost models for risk prediction and stratification.",
            "Contributed to a clinician-friendly interface that retrieves predictions from curated tables for practical point-of-care use.",
          ],
        },
      ],
    },
    {
      period: "January 2024 - December 2024",
      title: "Data Scientist Intern",
      organization: "Southwest Airlines",
      location: "Dallas, Texas, USA",
      summary:
        "Built baggage-risk prediction workflows, classical ML models, and reusable Python pipelines for operational decision support.",
      sections: [
        {
          title: "Operational ML",
          points: [
            "Developed a predictive workflow to flag baggage at high risk of being mishandled or delayed using transfer-point, routing, scan-behavior, and historical features.",
            "Trained classification models such as Random Forest and XGBoost for mishandled baggage detection and regression models for delay-time estimation.",
            "Packaged outputs into Python pipelines and Power BI dashboards that highlight risk by route, connection pattern, and station.",
          ],
        },
      ],
    },
    {
      period: "2021 - June 2023",
      title: "Data Analyst",
      organization: "Fisec Global - Supply Chain and Finance Data",
      location: "Remote (Hyderabad, India)",
      summary:
        "Worked on large-scale supply chain and finance pipelines, forecasting, and analytics workflows across modern cloud data platforms.",
      sections: [
        {
          title: "Data platforms and forecasting",
          points: [
            "Worked on high-volume pipelines that moved supply-chain and finance data into cloud warehouses such as Snowflake and Redshift, with millions of records per day.",
            "Helped design and maintain ETL flows using Airflow, Spark, and Kafka for forecasting, inventory, and billing data.",
            "Wrote and optimized SQL transformations powering Tableau and QuickSight dashboards for forecast error, stockouts, inventory turnover, and days of supply.",
          ],
        },
      ],
    },
  ],
  education: [
    {
      title: "Master of Science in Data Science",
      description: "Indiana University Bloomington, Bloomington, IN, USA",
      meta: "2023 - 2025",
    },
    {
      title: "Bachelor's in Technology, Computer Science",
      description: "SRM Institute of Science and Technology, Chennai, India",
      meta: "2019 - 2023",
    },
  ],
  skillset: [
    {
      key: "languages",
      title: "Languages",
      items: [
        { name: "Python", icon: "python", note: "Primary language" },
        { name: "SQL", icon: "sql", note: "Analytics and warehousing" },
        { name: "R", icon: "r", note: "Statistics and modeling" },
        { name: "SAS", badge: "SAS", note: "Statistical analysis" },
        { name: "Java", icon: "java", note: "General-purpose development" },
        { name: "C", badge: "C", note: "Programming fundamentals" },
        { name: "C++", icon: "cpp", note: "Core programming foundation" },
        { name: "XML", badge: "XML", note: "Structured data formats" },
      ],
    },
    {
      key: "ai",
      title: "AI & ML",
      items: [
        { name: "OpenAI API", icon: "openai", note: "Applied AI workflows" },
        { name: "LangChain", icon: "langchain", note: "LLM orchestration" },
        { name: "LangGraph", icon: "langgraph", note: "Graph-based agent workflows" },
        { name: "PyTorch", icon: "pytorch", note: "Deep learning" },
        { name: "TensorFlow", icon: "tensorflow", note: "Model training" },
        { name: "Transformers", badge: "TR", note: "Modern sequence modeling" },
        { name: "Prompt Engineering", badge: "PE", note: "Instruction design and tuning" },
        { name: "Agentic AI", badge: "AA", note: "Tool-using autonomous flows" },
        { name: "Multi-Agent Systems", badge: "MAS", note: "Coordinated agent patterns" },
        { name: "NLP", badge: "NLP", note: "Text pipelines and modeling" },
        { name: "RAG", badge: "RAG", note: "Retrieval-driven AI apps" },
        { name: "Embeddings", badge: "EMB", note: "Semantic representation" },
        { name: "Vector Databases", icon: "vectordb", note: "Embedding storage and retrieval" },
        { name: "Pinecone", icon: "pinecone", note: "Managed vector search" },
        { name: "ChromaDB", icon: "chromadb", note: "Local vector store workflows" },
        { name: "FAISS", icon: "faiss", note: "Similarity search and indexing" },
        { name: "ANN", badge: "ANN", note: "Approximate nearest neighbor search" },
        { name: "Hybrid Search", badge: "HS", note: "Lexical plus semantic retrieval" },
        { name: "Similarity Search", badge: "SIM", note: "Vector-based retrieval" },
        { name: "Tool Calling", badge: "TC", note: "Model-to-tool execution" },
        { name: "Function Calling", badge: "FC", note: "Structured action interfaces" },
        { name: "State Management", badge: "SM", note: "Conversation and workflow state" },
        { name: "MCP", icon: "mcp", note: "Tool and context integration" },
        { name: "A2A", badge: "A2A", note: "Agent-to-agent coordination" },
        { name: "scikit-learn", badge: "SK", note: "Classical ML workflows" },
        { name: "XGBoost", badge: "XGB", note: "High-performance boosting" },
        { name: "Dimensional Modeling", badge: "DM", note: "Analytical data design" },
        { name: "Thematic Analysis", badge: "TA", note: "Qualitative text analysis" },
      ],
    },
    {
      key: "nlp",
      title: "NLP & Embeddings",
      items: [
        { name: "Tokenization", badge: "TOK", note: "Text preprocessing" },
        { name: "TF-IDF", badge: "TF", note: "Sparse text features" },
        { name: "Bag-of-Words", badge: "BOW", note: "Classic text representation" },
        { name: "Word2Vec", badge: "W2V", note: "Distributed word vectors" },
        { name: "GloVe", badge: "GV", note: "Pretrained word embeddings" },
        { name: "Embeddings", badge: "EMB", note: "Semantic search foundations" },
      ],
    },
    {
      key: "graph",
      title: "Graph & Reasoning",
      items: [
        { name: "Knowledge Graphs", badge: "KG", note: "Entity and relationship modeling" },
        { name: "Neo4j", icon: "neo4j", note: "Graph database workflows" },
        { name: "Cypher", badge: "CYP", note: "Graph query language" },
      ],
    },
    {
      key: "analytics",
      title: "Analytics & BI",
      items: [
        { name: "Power BI", icon: "powerbi", note: "Executive dashboards" },
        { name: "Tableau", icon: "tableau", note: "Interactive reporting" },
        { name: "QuickSight", badge: "QS", note: "AWS business intelligence" },
        { name: "Excel", badge: "XL", note: "Business analysis" },
        { name: "Microsoft Office", badge: "OFF", note: "Business productivity suite" },
        { name: "MS Access", badge: "ACC", note: "Desktop database tooling" },
        { name: "EDA", badge: "EDA", note: "Exploratory analysis" },
        { name: "Hypothesis Testing", badge: "HT", note: "Statistical validation" },
        { name: "Statistics", badge: "STAT", note: "Testing and interpretation" },
        { name: "Time Series Analysis", badge: "TS", note: "Forecasting and trend analysis" },
        { name: "Business Intelligence", badge: "BI", note: "Decision-support reporting" },
      ],
    },
    {
      key: "bigdata",
      title: "Big Data & Analytics",
      items: [
        { name: "Spark", badge: "SP", note: "Distributed processing" },
        { name: "PySpark", badge: "PS", note: "Spark with Python" },
        { name: "Databricks", icon: "databricks", note: "Lakehouse analytics" },
        { name: "BigQuery", badge: "BQ", note: "Warehouse analytics" },
        { name: "Airflow", icon: "airflow", note: "Workflow orchestration" },
        { name: "Kafka", icon: "kafka", note: "Streaming pipelines" },
        { name: "dbt", badge: "dbt", note: "Transformation modeling" },
        { name: "ETL", badge: "ETL", note: "Data movement and transformation" },
        { name: "Data Integration", badge: "DI", note: "Cross-source data pipelines" },
        { name: "Big Data Technologies", badge: "BD", note: "Large-scale processing stack" },
      ],
    },
    {
      key: "database",
      title: "Database & Storage",
      items: [
        { name: "MySQL", icon: "mysql", note: "Relational database" },
        { name: "PostgreSQL", icon: "postgresql", note: "Relational data storage" },
        { name: "SQL Server", badge: "MSS", note: "Enterprise relational database" },
        { name: "MongoDB", icon: "mongodb", note: "Document database" },
        { name: "Snowflake", icon: "snowflake", note: "Cloud data platform" },
        { name: "Redshift", badge: "RS", note: "Warehouse analytics" },
        { name: "SQL", icon: "sql", note: "Querying and modeling" },
        { name: "Data Warehousing", badge: "DWH", note: "Analytical storage architecture" },
      ],
    },
    {
      key: "platforms",
      title: "Cloud & Platforms",
      items: [
        { name: "AWS", icon: "aws", note: "Cloud pipelines" },
        { name: "AWS Services", badge: "AWS", note: "Broader cloud tooling" },
        { name: "Azure Data Lake", badge: "ADL", note: "Cloud storage and analytics" },
        { name: "Databricks", icon: "databricks", note: "Lakehouse analytics" },
        { name: "Azure", badge: "AZ", note: "Cloud services exposure" },
        { name: "CRA/CRM", badge: "CRM", note: "Clinical and customer data systems" },
        { name: "Git", badge: "GIT", note: "Version control workflow" },
        { name: "GitHub", badge: "GH", note: "Collaboration and code hosting" },
        { name: "GitHub Actions", icon: "githubactions", note: "CI/CD automation" },
        { name: "Docker", icon: "docker", note: "Containerized workflows" },
      ],
    },
    {
      key: "datascience",
      title: "Data Science Methods",
      items: [
        { name: "Data Wrangling", badge: "DW", note: "Cleaning and shaping data" },
        { name: "Statistical Analysis", badge: "SA", note: "Inference and measurement" },
        { name: "Survival & Safety Analysis", badge: "SSA", note: "Risk and longitudinal analysis" },
        { name: "Natural Language Processing", badge: "NLP", note: "Text analysis and modeling" },
        { name: "Data Visualization", badge: "DV", note: "Communicating insights visually" },
        { name: "Data Engineering", badge: "DE", note: "Reliable production data flows" },
        { name: "Data Governance", badge: "DG", note: "Quality, controls, and stewardship" },
      ],
    },
  ],
};

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = value;
  }
}

function setLink(id, href) {
  const element = document.getElementById(id);
  if (element) {
    element.href = href;
  }
}

function setImage(id, src, alt) {
  const element = document.getElementById(id);
  if (element) {
    element.src = src;
    element.alt = alt;
  }
}

function renderSocials() {
  const container = document.getElementById("profile-links");
  const primaryLinks = [
    {
      label: "Say hello",
      href: `mailto:${portfolioData.email}`,
      icon: "email",
    },
    {
      label: "View resume",
      href: portfolioData.resumeUrl,
      icon: "resume",
    },
    ...portfolioData.socials.map((item) => ({
      label: item.label,
      href: item.href,
      icon: item.label.toLowerCase(),
    })),
  ];

  container.innerHTML = primaryLinks
    .map(
      (item) => `
        <a class="profile-link-card" href="${item.href}" target="_blank" rel="noreferrer">
          <span class="profile-link-icon">${iconMap[item.icon]}</span>
          <span class="profile-link-label">${item.label}</span>
        </a>
      `,
    )
    .join("");
}

function renderFacts() {
  const container = document.getElementById("hero-facts");
  container.innerHTML = portfolioData.facts
    .map((fact) => `<span class="fact-chip">${fact}</span>`)
    .join("");
}

function renderSkills() {
  const container = document.getElementById("skill-pills");
  container.innerHTML = portfolioData.skills
    .map((skill) => `<span class="pill">${skill}</span>`)
    .join("");
}

function renderProjects() {
  const container = document.getElementById("project-grid");
  container.innerHTML = portfolioData.projects
    .map(
      (project) => `
        <article class="project-card">
          <img class="project-image" src="${project.image}" alt="${project.title}" />
          <div class="project-body">
            <div class="project-meta">
              <span>${project.category}</span>
              <span>${project.year}</span>
            </div>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <ul class="project-highlights">
              ${project.highlights.map((item) => `<li>${item}</li>`).join("")}
            </ul>
            <div class="card-footer">
              <div class="tag-row">
                ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
              </div>
              <a class="card-link" href="${project.href}" target="_blank" rel="noreferrer">${project.linkLabel}</a>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderTimeline() {
  const container = document.getElementById("timeline-list");
  const panel = document.getElementById("experience-panel");
  if (!container || !panel) {
    return;
  }

  const items = portfolioData.timeline;
  let activeIndex = 0;

  function renderPanel(index) {
    const item = items[index];
    panel.innerHTML = `
      <div class="experience-panel-head">
        <div>
          <p class="experience-panel-period">${item.period}</p>
          <h3>${item.title}</h3>
          <p class="experience-panel-org">${item.organization} <span>${item.location}</span></p>
        </div>
      </div>
      <p class="experience-panel-summary">${item.summary}</p>
      ${item.sections
        .map(
          (section) => `
            <section class="experience-detail-block">
              <p class="experience-detail-title">${section.title}</p>
              <ul class="experience-detail-points">
                ${section.points.map((point) => `<li>${point}</li>`).join("")}
              </ul>
            </section>
          `,
        )
        .join("")}
    `;
  }

  container.innerHTML = items
    .map(
      (item, index) => `
        <button class="experience-tab${index === 0 ? " is-active" : ""}" type="button" data-index="${index}" role="tab" aria-selected="${index === 0 ? "true" : "false"}">
          <span class="experience-tab-top">
            <span class="experience-tab-role">${item.title}</span>
            <span class="experience-tab-period">${item.period}</span>
          </span>
          <span class="experience-tab-org">${item.organization}</span>
        </button>
      `,
    )
    .join("");

  renderPanel(activeIndex);

  container.querySelectorAll(".experience-tab").forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.index);
      if (Number.isNaN(index) || index === activeIndex) {
        return;
      }

      activeIndex = index;
      container.querySelectorAll(".experience-tab").forEach((node, nodeIndex) => {
        const isActive = nodeIndex === activeIndex;
        node.classList.toggle("is-active", isActive);
        node.setAttribute("aria-selected", String(isActive));
      });
      renderPanel(activeIndex);
    });
  });
}

function renderList(id, items) {
  const container = document.getElementById(id);
  container.innerHTML = items
    .map(
      (item) => `
        <article class="list-card">
          <div class="list-meta">${item.meta}</div>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </article>
      `,
    )
    .join("");
}

function renderSkillShowcase() {
  const tabs = document.getElementById("skills-tab-row");
  const grid = document.getElementById("skills-grid");
  if (!tabs || !grid) {
    return;
  }

  const groups = portfolioData.skillset;
  let activeGroup = groups[0]?.key;

  function paintGrid(key) {
    const current = groups.find((group) => group.key === key) || groups[0];
    grid.innerHTML = current.items
      .map(
        (item) => `
          <article class="skill-logo-card">
            <span class="skill-logo-mark">${skillIconMap[item.icon] || `<span class="skill-badge-text">${item.badge || item.name.slice(0, 2).toUpperCase()}</span>`}</span>
            <div class="skill-logo-copy">
              <h3>${item.name}</h3>
              <p>${item.note}</p>
            </div>
          </article>
        `,
      )
      .join("");
  }

  tabs.innerHTML = groups
    .map(
      (group, index) => `
        <button class="skills-tab${index === 0 ? " is-active" : ""}" type="button" data-key="${group.key}">
          ${group.title}
        </button>
      `,
    )
    .join("");

  paintGrid(activeGroup);

  tabs.querySelectorAll(".skills-tab").forEach((button) => {
    button.addEventListener("click", () => {
      const { key } = button.dataset;
      if (!key || key === activeGroup) {
        return;
      }

      activeGroup = key;
      tabs.querySelectorAll(".skills-tab").forEach((node) => {
        node.classList.toggle("is-active", node.dataset.key === activeGroup);
      });
      paintGrid(activeGroup);
    });
  });
}

function renderPublications() {
  const container = document.getElementById("publication-list");
  container.innerHTML = portfolioData.publications
    .map(
      (item) => `
        <article class="list-card publication-card">
          <div class="list-meta">${item.meta}</div>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
          <p class="publication-details">${item.details}</p>
          <a class="card-link" href="${item.href}" target="_blank" rel="noreferrer">View publication</a>
        </article>
      `,
    )
    .join("");
}

function renderPublicationBanner() {
  const [featuredPublication] = portfolioData.publications;
  if (!featuredPublication) {
    return;
  }

  setLink("publication-banner", featuredPublication.href);
  setText("publication-banner-title", featuredPublication.title);
}

function initMotion() {
  const root = document.documentElement;
  const progress = document.getElementById("scroll-progress");
  const ambientNodes = document.querySelectorAll(".ambient");
  const revealNodes = document.querySelectorAll(".reveal");
  const rippleTargets = document.querySelectorAll(
    ".button, .profile-link-card, .project-card, .list-card, .experience-tab, .skill-logo-card, .skills-tab",
  );

  function updateScrollProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    const progressValue = `${Math.min(100, Math.max(0, ratio))}%`;
    root.style.setProperty("--scroll-progress", progressValue);
    if (progress) {
      progress.style.setProperty("width", progressValue);
    }

    const scrollOffset = window.scrollY * 0.04;
    ambientNodes.forEach((node, index) => {
      const drift = scrollOffset * (index + 1) * 0.45;
      node.style.transform = `translate3d(0, ${drift}px, 0)`;
    });
  }

  function updateMouseGlow(event) {
    root.style.setProperty("--mouse-x", `${event.clientX}px`);
    root.style.setProperty("--mouse-y", `${event.clientY}px`);
  }

  function initRevealObserver() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -10% 0px",
      },
    );

    revealNodes.forEach((node) => observer.observe(node));
  }

  function addRippleEffect() {
    rippleTargets.forEach((target) => {
      target.classList.add("ripple-host");
      target.addEventListener("click", (event) => {
        const rect = target.getBoundingClientRect();
        const ripple = document.createElement("span");
        ripple.className = "ripple";
        ripple.style.left = `${event.clientX - rect.left}px`;
        ripple.style.top = `${event.clientY - rect.top}px`;
        target.appendChild(ripple);
        window.setTimeout(() => ripple.remove(), 650);
      });
    });
  }

  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  window.addEventListener("mousemove", updateMouseGlow, { passive: true });
  initRevealObserver();
  addRippleEffect();
  updateScrollProgress();
}

function boot() {
  document.title = `${portfolioData.displayName} | Portfolio`;

  setText("hero-name", portfolioData.name);
  setText("hero-bio", portfolioData.title);
  setText("about-copy", portfolioData.about);
  setText("contact-copy", portfolioData.contact);
  setText("profile-role", portfolioData.role);
  setText("profile-location", portfolioData.location);
  setText("profile-focus", portfolioData.focus);
  setImage("profile-image", portfolioData.profileImage, `${portfolioData.displayName} portrait`);

  setLink("contact-button", `mailto:${portfolioData.email}`);
  setLink("profile-email", `mailto:${portfolioData.email}`);
  setLink("profile-resume", portfolioData.resumeUrl);

  setText("profile-email", portfolioData.email);

  renderSocials();
  renderFacts();
  renderSkills();
  renderProjects();
  renderPublicationBanner();
  renderPublications();
  renderTimeline();
  renderList("education-list", portfolioData.education);
  renderSkillShowcase();
  initMotion();
}

boot();
