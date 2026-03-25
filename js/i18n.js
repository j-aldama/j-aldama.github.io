(function () {
  var translations = {
    en: {
      // Nav
      'nav.about': 'About',
      'nav.experience': 'Experience',
      'nav.skills': 'Skills',
      'nav.projects': 'Projects',
      'nav.education': 'Education',
      'nav.contact': 'Contact',

      // Hero
      'hero.greeting': "Hi, I'm",
      'hero.role': 'Development Manager at Neurya',
      'hero.subtitle': 'Software Engineering & AI Automation',
      'hero.summary': '8+ years building software, leading teams, and shipping AI-driven solutions. From test automation to agentic development, I bridge hands-on technical execution with strategic leadership.',
      'hero.cta_projects': 'View Projects',
      'hero.cta_contact': 'Contact Me',

      // About
      'about.title': 'About Me',
      'about.description': 'Development Manager with 8+ years of experience in software engineering, test automation, and AI-driven solutions. Proven track record of leading technical teams, defining development standards, and delivering end-to-end solutions. Currently leading the Development department at Neurya.',
      'about.h1_title': 'Fast-Track Promotion',
      'about.h1_desc': 'Promoted from AI Automation Engineer to Development Manager at Neurya within 5 months.',
      'about.h2_title': 'Agentic Development Pioneer',
      'about.h2_desc': 'Built full-stack apps (Django + Next.js) with AI agents for data analysis and automation.',
      'about.h3_title': '25+ Automation Flows',
      'about.h3_desc': 'Designed and deployed automation flows using n8n, reducing manual processing time significantly.',
      'about.h4_title': 'Team Performance Dashboard',
      'about.h4_desc': 'Built a metrics dashboard with FastAPI + Next.js integrating Plane and GitHub activity.',
      'about.h5_title': 'QA Hiring Leadership',
      'about.h5_desc': 'Led QA hiring processes at Softtek, interviewing candidates across all seniority levels.',

      // Experience
      'exp.title': 'Professional Experience',
      'exp.neurya_dm_date': 'Dec 2025 \u2013 Present',
      'exp.neurya_dm_role': 'Development Manager',
      'exp.neurya_dm_1': 'Lead Development department \u2014 project planning, task assignment, delivery timelines',
      'exp.neurya_dm_2': 'Define technical strategy for automation and AI-driven solutions',
      'exp.neurya_dm_3': 'Drive team growth through hiring, onboarding, and mentoring',
      'exp.neurya_dm_4': 'Built team performance dashboard (FastAPI + Next.js) with Plane and GitHub metrics',
      'exp.neurya_dm_5': 'Accelerate workflows using agentic coding tools (Claude Code, Codex)',
      'exp.neurya_ai_date': 'Jul 2025 \u2013 Nov 2025',
      'exp.neurya_ai_role': 'AI Automation Engineer',
      'exp.neurya_ai_1': 'Designed and deployed 25+ n8n automation flows for clients',
      'exp.neurya_ai_2': 'Built AI agents using Google and OpenAI LLMs for document processing',
      'exp.neurya_ai_3': 'Pioneered agentic development: full-stack solutions with AI agents on the backend',
      'exp.neurya_ai_4': 'Developed Python APIs with FastAPI consumed by n8n',
      'exp.apexon_date': 'Jun 2024 \u2013 Mar 2025',
      'exp.apexon_role': 'Software Development Engineer in Test',
      'exp.apexon_1': 'Comprehensive testing of websites and APIs',
      'exp.apexon_2': 'API testing using Rest Assured, Java, and Postman',
      'exp.apexon_3': 'Optimized test coverage through innovative testing approaches',
      'exp.softtek_date': 'Sep 2021 \u2013 Jan 2024',
      'exp.softtek_role': 'Software Development Engineer in Test',
      'exp.softtek_1': 'Tested websites and APIs using Appvance, Selenium, and Postman',
      'exp.softtek_2': 'Designed and automated comprehensive test cases',
      'exp.softtek_3': 'Contributed to QA hiring \u2014 interviewed candidates at all levels',
      'exp.softtek_4': "Participated in Softtek's QA/SDET Academy as student and instructor",
      'exp.microsip_date': 'Mar 2019 \u2013 Sep 2021',
      'exp.microsip_role': 'Software Developer',
      'exp.microsip_1': 'Developed new modules and tools for the Microsip ERP system',
      'exp.microsip_2': 'Improved existing modules for efficiency and evolving requirements',
      'exp.genomico_date': 'Feb 2018 \u2013 Mar 2019',
      'exp.genomico_role': 'Software Developer',
      'exp.genomico_company': 'Inst. de Ciencia y Medicina Genomica \u00b7 Torreon, Coahuila',
      'exp.genomico_1': 'Connected CellDyn lab devices, automating data acquisition',
      'exp.genomico_2': 'Built a new administrative system with laboratory functionalities',

      // Skills
      'skills.title': 'Technical Skills',
      'skills.languages': 'Languages',
      'skills.automation': 'Automation & Testing',
      'skills.ai': 'AI & Agentic Dev',
      'skills.databases': 'Databases',
      'skills.tools': 'Tools & DevOps',

      // Projects
      'projects.title': 'Projects',
      'projects.dashboard_desc': 'Team performance dashboard \u2014 FastAPI + Next.js integrating Plane and GitHub metrics.',
      'projects.testgen_desc': 'AI-powered test case generator using Python and LLMs.',
      'projects.mdpdf_desc': 'Markdown to PDF conversion engine using Puppeteer and Marked.',
      'projects.login_desc': 'Authentication app built with TypeScript.',
      'projects.devtools_desc': 'Chrome DevTools Protocol automation with Java.',
      'projects.selenium_desc': 'Selenium WebDriver framework with Maven and Java.',
      'projects.view_all': 'View all on GitHub',

      // Education
      'edu.title': 'Education & Certifications',
      'edu.education': 'Education',
      'edu.masters': "Master's in Mechatronic Engineering",
      'edu.masters_school': 'Instituto Tecnológico Superior de Lerdo',
      'edu.bachelors': 'B.S. Computer Engineering',
      'edu.bachelors_school': 'Instituto Tecnológico de la Laguna',
      'edu.certifications': 'Certifications',
      'edu.istqb_date': 'November 2023',
      'edu.istqb_desc': 'Certified Tester Foundation Level',
      'edu.a4q_date': 'July 2022',
      'edu.a4q_desc': 'Certified Selenium Tester',

      // Contact
      'contact.title': 'Get in Touch',
      'contact.description': "I'm always open to discussing new opportunities, collaborations, or just talking tech. Feel free to reach out!",
      'contact.email_btn': 'Send Email',

      // Footer
      'footer.built': 'Built with HTML, Tailwind CSS & JavaScript'
    },

    es: {
      // Nav
      'nav.about': 'Acerca de',
      'nav.experience': 'Experiencia',
      'nav.skills': 'Habilidades',
      'nav.projects': 'Proyectos',
      'nav.education': 'Educación',
      'nav.contact': 'Contacto',

      // Hero
      'hero.greeting': 'Hola, soy',
      'hero.role': 'Development Manager en Neurya',
      'hero.subtitle': 'Ingeniería de Software & Automatización con IA',
      'hero.summary': '8+ años construyendo software, liderando equipos y entregando soluciones impulsadas por IA. Desde automatización de pruebas hasta desarrollo agéntico, conecto la ejecución técnica con el liderazgo estratégico.',
      'hero.cta_projects': 'Ver Proyectos',
      'hero.cta_contact': 'Contáctame',

      // About
      'about.title': 'Acerca de Mí',
      'about.description': 'Development Manager con 8+ años de experiencia en ingeniería de software, automatización de pruebas y soluciones impulsadas por IA. Historial comprobado liderando equipos técnicos, definiendo estándares de desarrollo y entregando soluciones de principio a fin. Actualmente liderando el departamento de Desarrollo en Neurya.',
      'about.h1_title': 'Promoción Acelerada',
      'about.h1_desc': 'Promovido de AI Automation Engineer a Development Manager en Neurya en solo 5 meses.',
      'about.h2_title': 'Pionero en Desarrollo Agéntico',
      'about.h2_desc': 'Construí aplicaciones full-stack (Django + Next.js) con agentes de IA para análisis de datos y automatización.',
      'about.h3_title': '25+ Flujos de Automatización',
      'about.h3_desc': 'Diseñé y desplegué flujos de automatización con n8n, reduciendo significativamente el tiempo de procesamiento manual.',
      'about.h4_title': 'Dashboard de Rendimiento',
      'about.h4_desc': 'Construí un dashboard de métricas con FastAPI + Next.js integrando Plane y actividad de GitHub.',
      'about.h5_title': 'Liderazgo en Contratación QA',
      'about.h5_desc': 'Lideré procesos de contratación QA en Softtek, entrevistando candidatos de todos los niveles.',

      // Experience
      'exp.title': 'Experiencia Profesional',
      'exp.neurya_dm_date': 'Dic 2025 \u2013 Presente',
      'exp.neurya_dm_role': 'Development Manager',
      'exp.neurya_dm_1': 'Lidero el departamento de Desarrollo \u2014 planificación, asignación de tareas, tiempos de entrega',
      'exp.neurya_dm_2': 'Defino estrategia técnica para automatización y soluciones con IA',
      'exp.neurya_dm_3': 'Impulso el crecimiento del equipo mediante contratación, onboarding y mentoría',
      'exp.neurya_dm_4': 'Construí dashboard de rendimiento del equipo (FastAPI + Next.js) con métricas de Plane y GitHub',
      'exp.neurya_dm_5': 'Acelero flujos de trabajo usando herramientas de desarrollo agéntico (Claude Code, Codex)',
      'exp.neurya_ai_date': 'Jul 2025 \u2013 Nov 2025',
      'exp.neurya_ai_role': 'AI Automation Engineer',
      'exp.neurya_ai_1': 'Diseñé y desplegué 25+ flujos de automatización n8n para clientes',
      'exp.neurya_ai_2': 'Construí agentes de IA usando LLMs de Google y OpenAI para procesamiento de documentos',
      'exp.neurya_ai_3': 'Pionero en desarrollo agéntico: soluciones full-stack con agentes de IA en el backend',
      'exp.neurya_ai_4': 'Desarrollé APIs en Python con FastAPI consumidas por n8n',
      'exp.apexon_date': 'Jun 2024 \u2013 Mar 2025',
      'exp.apexon_role': 'Software Development Engineer in Test',
      'exp.apexon_1': 'Pruebas exhaustivas de sitios web y APIs',
      'exp.apexon_2': 'Pruebas de API usando Rest Assured, Java y Postman',
      'exp.apexon_3': 'Optimización de cobertura de pruebas mediante enfoques innovadores',
      'exp.softtek_date': 'Sep 2021 \u2013 Ene 2024',
      'exp.softtek_role': 'Software Development Engineer in Test',
      'exp.softtek_1': 'Pruebas de sitios web y APIs usando Appvance, Selenium y Postman',
      'exp.softtek_2': 'Diseño y automatización de casos de prueba exhaustivos',
      'exp.softtek_3': 'Contribución a contratación QA \u2014 entrevisté candidatos de todos los niveles',
      'exp.softtek_4': 'Participé en la Academia QA/SDET de Softtek como estudiante e instructor',
      'exp.microsip_date': 'Mar 2019 \u2013 Sep 2021',
      'exp.microsip_role': 'Desarrollador de Software',
      'exp.microsip_1': 'Desarrollo de nuevos módulos y herramientas para el sistema ERP Microsip',
      'exp.microsip_2': 'Mejora de módulos existentes para eficiencia y requisitos cambiantes',
      'exp.genomico_date': 'Feb 2018 \u2013 Mar 2019',
      'exp.genomico_role': 'Desarrollador de Software',
      'exp.genomico_company': 'Inst. de Ciencia y Medicina Genómica \u00b7 Torreón, Coahuila',
      'exp.genomico_1': 'Conexión de dispositivos de laboratorio CellDyn, automatizando la adquisición de datos',
      'exp.genomico_2': 'Construcción de un nuevo sistema administrativo con funcionalidades de laboratorio',

      // Skills
      'skills.title': 'Habilidades Técnicas',
      'skills.languages': 'Lenguajes',
      'skills.automation': 'Automatización y Testing',
      'skills.ai': 'IA y Desarrollo Agéntico',
      'skills.databases': 'Bases de Datos',
      'skills.tools': 'Herramientas y DevOps',

      // Projects
      'projects.title': 'Proyectos',
      'projects.dashboard_desc': 'Dashboard de rendimiento de equipo \u2014 FastAPI + Next.js integrando métricas de Plane y GitHub.',
      'projects.testgen_desc': 'Generador de casos de prueba con IA usando Python y LLMs.',
      'projects.mdpdf_desc': 'Motor de conversión de Markdown a PDF usando Puppeteer y Marked.',
      'projects.login_desc': 'Aplicación de autenticación construida con TypeScript.',
      'projects.devtools_desc': 'Automatización del Chrome DevTools Protocol con Java.',
      'projects.selenium_desc': 'Framework de Selenium WebDriver con Maven y Java.',
      'projects.view_all': 'Ver todos en GitHub',

      // Education
      'edu.title': 'Educación y Certificaciones',
      'edu.education': 'Educación',
      'edu.masters': 'Maestría en Ingeniería Mecatrónica',
      'edu.masters_school': 'Instituto Tecnológico Superior de Lerdo',
      'edu.bachelors': 'Ingeniería en Sistemas Computacionales',
      'edu.bachelors_school': 'Instituto Tecnológico de la Laguna',
      'edu.certifications': 'Certificaciones',
      'edu.istqb_date': 'Noviembre 2023',
      'edu.istqb_desc': 'Certified Tester Foundation Level',
      'edu.a4q_date': 'Julio 2022',
      'edu.a4q_desc': 'Certified Selenium Tester',

      // Contact
      'contact.title': 'Contacto',
      'contact.description': 'Siempre estoy abierto a discutir nuevas oportunidades, colaboraciones o simplemente hablar de tecnología. No dudes en escribirme.',
      'contact.email_btn': 'Enviar Email',

      // Footer
      'footer.built': 'Hecho con HTML, Tailwind CSS y JavaScript'
    }
  };

  var langBtn = document.getElementById('lang-toggle');
  var currentLang = 'en';

  function setLanguage(lang) {
    currentLang = lang;
    var dict = translations[lang];
    if (!dict) return;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.documentElement.lang = lang;
    langBtn.textContent = lang === 'en' ? 'ES' : 'EN';
    localStorage.setItem('lang', lang);
  }

  function getInitialLang() {
    var stored = localStorage.getItem('lang');
    if (stored && translations[stored]) return stored;
    var nav = (navigator.language || '').toLowerCase();
    if (nav.startsWith('es')) return 'es';
    return 'en';
  }

  // Apply on load
  var initial = getInitialLang();
  if (initial !== 'en') {
    setLanguage(initial);
  } else {
    currentLang = 'en';
    langBtn.textContent = 'ES';
    localStorage.setItem('lang', 'en');
  }

  // Toggle handler
  langBtn.addEventListener('click', function () {
    setLanguage(currentLang === 'en' ? 'es' : 'en');
  });
})();
