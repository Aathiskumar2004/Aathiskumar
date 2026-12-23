/**
 * Centralized data for AATHIS KUMAR G - Full Stack Developer Portfolio
 * Easy to update, cleanly organized, strictly follows authentic specifications.
 */

export const personalInfo = {
  name: "Aathis Kumar",
  brandName: "aathis.dev",
  role: "Full Stack Developer",
  shortRole: "FULL STACK DEVELOPER",
  headline: "Hi, I'm Aathis Kumar G",
  subHeadline: "Building solutions. Simplifying complexity.",
  description:
    "I build web and mobile applications, develop backend APIs, and create ERP solutions that simplify everyday business operations.",
  availability: "Open to opportunities",
  location: "Tamil Nadu, India",
  degree: "B.Sc. Computer Science",
  focus: "Full Stack Development",
  experienceHighlight: "Professional development and real-world project experience",
  
  // Social and Contact links - easily configurable
  email: "aathiskumaraathis@gmail.com", // Configurable email address
  github: "https://github.com/Aathiskumar2004",
  linkedin: "https://www.linkedin.com/in/aathiskumar", // Configurable LinkedIn profile
  resumeUrl: "/resume.pdf", // Configurable PDF path in public/
};

export const aboutData = {
  heading: "About Me",
  paragraphs: [
    "I'm Aathis Kumar. G, a Full Stack Developer with a Bachelor's degree in Computer Science and hands-on experience developing real-world web applications.",
    "I specialize in building responsive frontend interfaces, developing RESTful APIs, managing databases, and implementing complete application workflows using React.js, Node.js, Express.js, Laravel, PHP, and MySQL.",
    "Through my professional experience and personal projects, I have worked on ERP systems, employee management applications, school management systems, and e-commerce applications.",
    "I enjoy solving technical problems, learning new technologies, and transforming business requirements into reliable software solutions.",
    "My goal is to grow as a Software Engineer and contribute to impactful projects while continuously improving my technical skills.",
  ],
  infoPanel: [
    { label: "Education", value: "B.Sc. Computer Science" },
    { label: "Location", value: "Tamil Nadu, India" },
    { label: "Specialization", value: "Full Stack Development" },
    { label: "Current Role", value: "Junior Full Stack Developer" },
    { label: "Availability", value: "Open to Opportunities" },
  ],
};

export const skillsData = {
  heading: "Technical Skills",
  subheading: "A comprehensive toolkit built for delivering full-cycle, production-ready web applications.",
  categories: [
    {
      title: "Frontend Development",
      description: "Crafting modular, high-performance user interfaces and responsive web layouts.",
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js", "Tailwind CSS", "Bootstrap"],
    },
    {
      title: "Backend Development",
      description: "Engineering scalable APIs, modular business logic, and robust server architectures.",
      skills: ["Node.js", "Express.js", "PHP", "Laravel", "RESTful APIs"],
    },
    {
      title: "Database",
      description: "Relational schema design, query optimization, and document-based data persistence.",
      skills: ["MySQL", "MongoDB"],
    },
    {
      title: "Tools & Technologies",
      description: "Modern developer workflow tools, version control, and cloud hosting platforms.",
      skills: ["Git", "GitHub", "Postman", "VS Code", "Vercel", "Render"],
    },
    {
      title: "Other Core Competencies",
      description: "Architecture patterns, security implementations, and core engineering practices.",
      skills: [
        "JWT Authentication",
        "Role-Based Access Control",
        "CRUD Operations",
        "API Integration",
        "Responsive UI Development",
      ],
    },
  ],
};

export const projectsData = [
  {
    id: "employee-activity-system",
    title: "Employee Activity Management System",
    description:
      "A web-based application for managing employee activities, tracking work progress, and organizing employee-related information through a structured dashboard.",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js"],
    type: "Full Stack Application",
    status: "Completed",
    liveUrl: "https://employee-activity-management-system.vercel.app",
    githubUrl: "https://github.com/Aathiskumar2004/employee_activity_management_system",
    featured: true,
    highlights: [
      "Structured administrative dashboard for daily task tracking",
      "Robust REST APIs for activity logging and progress updates",
      "Responsive React UI with role-tailored views",
    ],
  },
  {
    id: "school-erp-system",
    title: "School ERP Management System",
    description:
      "Developing a school management platform with role-based dashboards, academic year management, branch access control, and communication modules for administrators, staff, and students.",
    technologies: ["React.js", "Vite", "Node.js", "Express.js", "MySQL", "JWT"],
    type: "Enterprise Web App",
    status: "In Development",
    liveUrl: null, // Authentic: explicitly no fake live demo link
    githubUrl: "https://github.com/Aathiskumar2004", // Configurable profile/repo link
    featured: true,
    highlights: [
      "Multi-role RBAC security with JWT token authentication",
      "Academic session management and multi-branch isolation",
      "Comprehensive modules for admin, faculty, and student portals",
    ],
  },
  {
    id: "green-park-erp",
    title: "Green Park ERP System",
    description:
      "Worked on a real-world ERP application involving student management, attendance, examination reports, file uploads, and system performance improvements.",
    technologies: ["Laravel", "PHP", "MySQL", "JavaScript", "AWS S3"],
    type: "Professional Project Experience",
    status: "Production Deployment",
    liveUrl: null, // Protected enterprise system; no confidential client URLs exposed
    githubUrl: null, // Proprietary codebase
    featured: true,
    highlights: [
      "Student lifecycle data architecture and attendance records",
      "Automated examination report generation and grade compilation",
      "Secure cloud document storage integration via AWS S3",
    ],
  },
  {
    id: "ecommerce-web-app",
    title: "E-Commerce Web Application",
    description:
      "Developed an e-commerce application with a React frontend and Node.js backend, integrating database operations and deploying the application online.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    type: "Personal Project",
    status: "Completed",
    liveUrl: null, // As per prompt, no fake features or invented links
    githubUrl: "https://github.com/Aathiskumar2004",
    featured: true,
    highlights: [
      "Dynamic catalog browsing and product category filtering",
      "State-managed cart checkout flow and order persistence",
      "RESTful backend service handling CRUD database transactions",
    ],
  },
];

export const experienceData = [
  {
    role: "Junior Full Stack Developer",
    company: "Software Development Company",
    period: "Professional Experience", // Easy to update
    location: "Tamil Nadu, India",
    description:
      "Worked on real-world web application development using Laravel, PHP, React.js, Node.js, and MySQL.",
    responsibilities: [
      "Developed and maintained web application modules based on business requirements.",
      "Implemented backend logic, database queries, and API integrations.",
      "Worked on ERP modules related to student management, attendance, and examination systems.",
      "Improved application functionality and resolved technical issues.",
      "Participated in client project support and onsite implementation activities.",
      "Collaborated with team members to deliver project requirements.",
    ],
    technologies: ["Laravel", "PHP", "React.js", "Node.js", "MySQL", "REST APIs"],
  },
  {
    role: "Full Stack Development Intern",
    company: "Software Solutions",
    period: "Internship", // Easy to update
    location: "Tamil Nadu, India",
    description:
      "Gained practical experience in full stack web development, application design, database management, and software development workflows.",
    responsibilities: [
      "Built interactive user interfaces with modern React components.",
      "Designed relational schemas and wrote structured SQL database queries.",
      "Assisted in end-to-end API integration and bug fixes across project iterations.",
      "Participated in agile stand-ups, code reviews, and Git collaborative workflows.",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MySQL", "Git"],
  },
];

export const educationData = {
  degree: "Bachelor of Science in Computer Science",
  institution: "NGM College, Pollachi",
  description:
    "Completed my undergraduate degree in Computer Science with a strong foundation in programming, database management, software development, and computer science fundamentals.",
  highlights: [
    "Core curriculum: Data Structures, OOP, Database Management Systems, Web Technologies",
    "Active participation in technical projects and laboratory application building",
  ],
};

export const certificationData = {
  title: "MERN Full Stack Development Certification",
  issuer: "KGISL MicroCollege (in collaboration with NSDC and Coursera)",
  description:
    "Completed Full Stack Development training through KGISL MicroCollege, in collaboration with NSDC and Coursera. Training included frontend development, backend development, database integration, and full stack application development using modern web technologies.",
  skillsAcquired: ["MongoDB", "Express.js", "React.js", "Node.js", "Full Stack Architecture", "REST API Development"],
};

export const softSkillsData = [
  {
    name: "Problem Solving",
    description: "Analytical mindset breaking down complex system requirements into modular, maintainable code solutions.",
  },
  {
    name: "Teamwork",
    description: "Collaborative engineer accustomed to cross-functional alignment, peer reviews, and shared ownership.",
  },
  {
    name: "Creativity",
    description: "Crafting intuitive digital experiences and elegant architectural solutions with clean UX aesthetics.",
  },
  {
    name: "Time Management",
    description: "Prioritizing tasks and project deliverables systematically to meet milestones reliably.",
  },
  {
    name: "Client Communication",
    description: "Empathetic communication during onsite implementations and user requirement discussions.",
  },
  {
    name: "Adaptability",
    description: "Quickly learning new technology stacks, frameworks, and evolving engineering methodologies.",
  },
];

export const skillUsageMap = {
  "React.js": "Employee Activity, School ERP & E-Commerce",
  "Next.js": "Portfolio & Modern SSR Web Apps",
  "JavaScript": "Green Park ERP & Full Stack Web Apps",
  "Tailwind CSS": "Responsive UI & Design Systems",
  "HTML5": "Semantic Web Interfaces",
  "CSS3": "Custom Layouts & Animations",
  "Bootstrap": "Rapid Responsive Admin Dashboards",
  "Node.js": "Employee Activity, School ERP & E-Commerce",
  "Express.js": "REST APIs & Backend Services",
  "PHP": "Green Park ERP Production Modules",
  "Laravel": "Green Park ERP System (Attendance & Exams)",
  "RESTful APIs": "ERP & Employee Activity Integrations",
  "MySQL": "School ERP & Green Park ERP Databases",
  "MongoDB": "Employee Activity & E-Commerce Stores",
  "Git": "Collaborative Version Control",
  "GitHub": "Open Source & Project Repositories",
  "Postman": "API Testing & Endpoint Validation",
  "VS Code": "Primary Development Environment",
  "Vercel": "Employee Activity & Frontend Deployments",
  "Render": "Backend API Hosting",
  "AWS S3": "Green Park ERP Document Storage",
  "JWT Authentication": "School ERP Multi-Role Security",
  "Role-Based Access Control": "School ERP Admin, Staff & Student Portals",
  "CRUD Operations": "Core Data Management Workflows",
  "API Integration": "Frontend-to-Backend Data Sync",
  "Responsive UI Development": "Mobile-First & Desktop Dashboards",
};

export const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Work", href: "/work" },
  { name: "Journey", href: "/journey" },
  { name: "Contact", href: "/contact" },
];
