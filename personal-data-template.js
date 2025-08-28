// Personal Data Template
// Fill in your information here and I'll update the website

const personalData = {
    // Basic Information
    name: "Nithin",
    title: "Full-Stack Developer", // Your professional title
    location: "Your City, Country",
    email: "nithin.email@example.com",
    phone: "+1 (555) 123-4567",
    
    // Social Links
    socialLinks: {
        github: "https://github.com/yourhandle",
        linkedin: "https://linkedin.com/in/yourprofile",
        twitter: "https://twitter.com/yourhandle",
        portfolio: "https://yourwebsite.com"
    },
    
    // About Section
    about: {
        intro: "I'm a passionate full-stack developer with expertise in modern web technologies. I love creating digital experiences that make a difference and bring ideas to life through clean code and intuitive design.",
        description: "My journey in web development started with curiosity and has evolved into a career dedicated to building scalable, user-friendly applications. I believe in continuous learning and staying up-to-date with the latest technologies.",
        stats: {
            projects: "50+",
            experience: "3+",
            satisfaction: "100%"
        }
    },
    
    // Skills (Organize by category)
    skills: {
        frontend: [
            { name: "HTML5", icon: "fab fa-html5" },
            { name: "CSS3", icon: "fab fa-css3-alt" },
            { name: "JavaScript", icon: "fab fa-js-square" },
            { name: "React", icon: "fab fa-react" },
            { name: "Vue.js", icon: "fab fa-vuejs" },
            { name: "TypeScript", icon: "fab fa-js-square" }
        ],
        backend: [
            { name: "Node.js", icon: "fab fa-node-js" },
            { name: "Python", icon: "fab fa-python" },
            { name: "Express.js", icon: "fas fa-server" },
            { name: "MongoDB", icon: "fas fa-database" },
            { name: "PostgreSQL", icon: "fas fa-database" },
            { name: "REST APIs", icon: "fas fa-code" }
        ],
        tools: [
            { name: "Git", icon: "fab fa-git-alt" },
            { name: "GitHub", icon: "fab fa-github" },
            { name: "VS Code", icon: "fas fa-code" },
            { name: "Docker", icon: "fab fa-docker" },
            { name: "AWS", icon: "fab fa-aws" },
            { name: "Figma", icon: "fab fa-figma" }
        ]
    },
    
    // Experience
    experience: [
        {
            title: "Senior Full-Stack Developer",
            company: "Your Current Company",
            period: "2022 - Present",
            description: "Led development of multiple web applications using React, Node.js, and MongoDB. Collaborated with cross-functional teams to deliver high-quality software solutions.",
            technologies: ["React", "Node.js", "MongoDB", "AWS"]
        },
        {
            title: "Frontend Developer",
            company: "Previous Company",
            period: "2020 - 2022",
            description: "Developed responsive web interfaces using React and Vue.js. Improved application performance and user experience through code optimization.",
            technologies: ["React", "Vue.js", "JavaScript", "CSS3"]
        }
    ],
    
    // Education
    education: [
        {
            degree: "Bachelor of Computer Science",
            institution: "Your University",
            year: "2020",
            description: "Specialized in software engineering and web development."
        }
    ],
    
    // Projects
    projects: [
        {
            title: "E-Commerce Platform",
            description: "A full-stack e-commerce platform with React frontend, Node.js backend, and integrated payment processing.",
            technologies: ["React", "Node.js", "MongoDB", "Stripe"],
            category: "web",
            liveUrl: "https://your-project.com",
            githubUrl: "https://github.com/yourusername/ecommerce",
            image: "images/ecommerce-project.jpg"
        },
        {
            title: "Task Management App",
            description: "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
            technologies: ["Vue.js", "Socket.io", "Express", "PostgreSQL"],
            category: "web",
            liveUrl: "https://your-taskapp.com",
            githubUrl: "https://github.com/yourusername/taskapp",
            image: "images/taskapp-project.jpg"
        },
        {
            title: "Mobile Weather App",
            description: "A responsive weather application with location-based forecasts, interactive maps, and beautiful animations.",
            technologies: ["React Native", "TypeScript", "Weather API", "Maps"],
            category: "mobile",
            liveUrl: "https://your-weatherapp.com",
            githubUrl: "https://github.com/yourusername/weatherapp",
            image: "images/weather-project.jpg"
        }
    ],
    
    // Resume
    resumeUrl: "Nithin_Resume_update.pdf", // Path to your resume file
    
    // Typing Animation Texts
    typingTexts: [
        "Full-Stack Developer",
        "UI/UX Enthusiast",
        "Problem Solver",
        "Tech Innovator"
    ]
};

// Export for use in updating the website
if (typeof module !== 'undefined' && module.exports) {
    module.exports = personalData;
}
