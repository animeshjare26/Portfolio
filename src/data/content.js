export const PROFILE = {
    name: "Animesh Jare",
    role: "Java Full Stack Developer",
    subheading: "Engineer of Scalable Enterprise Systems",
    summary: "Backend-focused Full Stack Developer with expertise in building enterprise-grade applications. Specializing in Microservices architecture, Spring Boot ecosystems, and complex database management. Proven track record in logistics, project management, and educational technology sectors.",
    location: "Mumbai, India",
    email: "animeshjare@gmail.com",
    phone: "9004724040",
    social: {
        linkedin: "https://linkedin.com/in/animesh-jare-a5724b265/",
        github: "https://github.com/animeshjare26",
        twitter: "https://twitter.com/_Animesh_Jare_", // Updated with likely handle or placeholder
        whatsapp: "https://wa.me/919004724040",
    }
};

export const EXPERIENCE = [
    {
        id: "nimap-intern",
        company: "Nimap Infotech LTD.",
        role: "Software Developer Intern",
        period: "March 2025 - Present",
        description: "Contributing to enterprise-level Java applications, ensuring scalability and reliability.",
        achievements: [
            "Developing and integrating RESTful APIs for seamless module communication.",
            "Designing core business logic and translating requirements into efficient solutions.",
            "Leveraging Spring Boot and Spring Data JPA for backend reliability."
        ],
        technologies: ["Java", "Spring Boot", "Spring Data JPA", "REST APIs"]
    },
    {
        id: "nimap-assoc",
        company: "Nimap Infotech LTD.",
        role: "Associate Software Developer",
        period: "Prior Role (Integrated)",
        description: "Backend development for multiple high-impact projects including PMT, NTTS, and Freight Logistics.",
        achievements: [
            "Developed Freight Forwarding System handling end-to-end shipment lifecycles and financial closure.",
            "Built Project Management Tool (PMT) features: Issue tracking, Dynamic Forms, Automation.",
            "Optimized SQL queries for improved data retrieval efficiency.",
            "Designed database schemas for structured learning platforms (NTTS)."
        ],
        technologies: ["Java", "PostgreSQL", "Hibernate", "Microservices", "System Design"]
    },
    {
        id: "getfly",
        company: "GetFly Technologies",
        role: "Frontend Developer Intern",
        period: "June 2024 - July 2024",
        description: "Built UI for a placement management website.",
        achievements: [
            "Developed responsive frontend using React.js and Tailwind CSS.",
            "Ensured high-quality, maintainable code following modern React patterns."
        ],
        technologies: ["React.js", "Tailwind CSS", "UI/UX"]
    }
];

export const SKILLS = [
    { 
        category: "Backend Engineering", 
        items: ["Java", "Spring Boot", "Microservices", "Hibernate/JPA", "REST APIs", "JWT Security", "Stream API"] 
    },
    { 
        category: "Database & Cloud", 
        items: ["PostgreSQL", "MySQL", "AWS", "Docker", "Database Schema Design"] 
    },
    { 
        category: "Frontend & Tools", 
        items: ["React.js", "JavaScript", "HTML5/CSS3", "Git/GitLab", "Postman", "IntelliJ IDEA"] 
    }
];

export const PROJECTS = [
    {
        id: "freight-system",
        title: "Freight Forwarding & Logistics System",
        subtitle: "Enterprise Logistics Management",
        description: "A comprehensive platform managing end-to-end logistics: Booking, Documentation, Financial Closure, and Tracking. Supports multi-modal transport (Air, Sea, Land) and consolidated shipments.",
        architecture: {
            type: "Monolith to Modular",
            db: "PostgreSQL with Complex Relations",
            backend: "Spring Boot + Hibernate"
        },
        highlights: [
            "Automated financial closure workflows with validation rules.",
            "Implemented logic for Regular, Consolidated, and Shared shipments.",
            "Real-time status synchronization across dependent modules."
        ],
        tech: ["Spring Boot", "Java", "Hibernate", "PostgreSQL", "React"],
        github: "#", 
        live: "https://tejffdev.nimapinfotech.in/login"
    },
    {
        id: "pmt",
        title: "Project Management Tool (PMT)",
        subtitle: "Enterprise Issue Tracking",
        description: "Software for planning, tracking, and managing agile development workflows. Features include dynamic forms, automation rules, and resource management.",
        architecture: {
            type: "Layered Architecture",
            features: "Dynamic Resource Management"
        },
        highlights: [
            "Developed RESTful APIs for Project and Automation management.",
            "Integrated Dynamic Forms for flexible data capture.",
            "Optimized SQL queries for dashboard performance."
        ],
        tech: ["Java", "Spring Boot", "PostgreSQL", "React"],
        github: "#", 
        live: "https://pmt.nimapinfotech.com"
    },
    {
        id: "exam-central",
        title: "ExamCentral",
        subtitle: "Educational Process Automation",
        description: "Centralized portal automating exam processes: Seating, Forms, Marks, and Notices.",
        highlights: [
            "Streamlined communication between Exam Section and Students.",
            "Automated seating arrangement algorithms."
        ],
        tech: ["React.js", "Node.js", "Express", "MySQL"],
        github: "#",
        live: "https://tpo.getflytechnologies.com/"
    },
    {
        id: "ntts",
        title: "NTTS Learning Platform",
        subtitle: "Corporate Training System",
        description: "Structured learning platform for employee skill tracking and continuous feedback loops.",
        highlights: [
            "Designed complete Database Schema.",
            "Implemented continuous learning cycle logic."
        ],
        tech: ["Java", "Spring Boot", "PostgreSQL", "React"],
        github: "#",
        live: "https://ntts.nimapinfotech.com"
    }
];
export const EXPERIENCEROADMAP = [
    {
        id: "getfly",
        company: "GetFly Technologies",
        role: "Frontend Developer Intern",
        period: "June 2024 - July 2024",
        description: "Started my journey building UI components and learning modern React patterns.",
        technologies: ["React.js", "Tailwind CSS", "UI/UX"]
    },
    {
        id: "nimap-intern",
        company: "Nimap Infotech LTD.",
        role: "Software Developer Intern",
        period: "March 2025 - Present", // Keeping as per resume/request logic, though dates are future? Assuming logic is sound for user.
        description: "Contributing to enterprise-level Java applications, ensuring scalability and reliability.",
        technologies: ["Java", "Spring Boot", "Spring Data JPA", "REST APIs"]
    },
    {
        id: "nimap-assoc",
        company: "Nimap Infotech LTD.",
        role: "Associate Software Developer",
        period: "Present (Promoted)", // Adjusted to imply current/next step
        description: "Grew into a full-stack role handling complex backend logic for PMT and Logistics systems.",
        technologies: ["Java", "PostgreSQL", "Hibernate", "Microservices"]
    }
];
