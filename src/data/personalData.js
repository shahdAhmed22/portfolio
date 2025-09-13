export const personalData = {
    name: 'Shahd Ahmed Moftah',
    title: 'Backend Engineer',
    profileImage: 'https://res.cloudinary.com/dutwvjwtj/image/upload/v1757787163/WhatsApp_Image_2025-09-13_at_21.00.44_2166f531_lxaoek.jpg', // [MISSING: Please provide a profile image URL or placeholder]
    profile: 'Backend Engineer with expertise in Node.js, Express.js, and database-driven systems. Skilled in building secure APIs, scalable architectures, and integrating authentication and payment solutions. Strong knowledge of DevOps practices including Docker, Kubernetes, and Ansible.',
    email: 'shahdahmedmoftah@gmail.com',
    phone: '01116252794',
    location: 'Bani-suef, Egypt',
    linkedin: 'https://www.linkedin.com/in/??', // [MISSING: CV says "LinkedIn" but no URL provided]
    github: 'https://github.com/??', // [MISSING: CV says "Github" but no username/URL provided]
    education: [
        {
            degree: 'Bachelor of Computer Science (IT)',
            institution: 'Egyptian E-Learning University',
            gpa: '3.01 / 4',
            grade: 'Very Good',
            period: '09/2021 – 07/2025',
            location: 'Bani-suef',
        },
    ],
    professionalExperience: [
        // [MISSING: The CV does not list any professional work experience, only projects. Should we leave this array empty?]
    ],
    skills: [
        { name: 'Node.js', icon: 'https://cdn.simpleicons.org/nodedotjs/339933' },
        { name: 'Express.js', icon: 'https://cdn.simpleicons.org/express/000000' },
        { name: 'JavaScript', icon: 'https://cdn.simpleicons.org/javascript/F7DF1E' },
        { name: 'MongoDB', icon: 'https://cdn.simpleicons.org/mongodb/47A248' },
        { name: 'RESTful APIs', icon: 'https://img.icons8.com/?size=100&id=55499&format=png&color=3178C6' },
        { name: 'GraphQL', icon: 'https://cdn.simpleicons.org/graphql/E10098' },
        { name: 'WebSockets', icon: 'https://cdn.simpleicons.org/socket.io/010101' },
        { name: 'Java', icon: 'https://img.icons8.com/color/480/000000/java-coffee-cup-logo.png' },
        { name: 'Python', icon: 'https://cdn.simpleicons.org/python/3776AB' },
        { name: 'C++', icon: 'https://cdn.simpleicons.org/cplusplus/00599C' },
        { name: 'Docker', icon: 'https://cdn.simpleicons.org/docker/2496ED' },
        { name: 'Kubernetes', icon: 'https://cdn.simpleicons.org/kubernetes/326CE5' },
        { name: 'Ansible', icon: 'https://cdn.simpleicons.org/ansible/EE0000' },
        { name: 'Git', icon: 'https://cdn.simpleicons.org/git/F05032' },
        { name: 'CI/CD', icon: 'https://cdn.simpleicons.org/githubactions/2088FF' },
        { name: 'Linux', icon: 'https://cdn.simpleicons.org/linux/FCC624' },
        { name: 'JWT', icon: 'https://cdn.simpleicons.org/jsonwebtokens/000000' },
        { name: 'Web Security', icon: 'https://cdn.simpleicons.org/hackthebox/9FEF00' },
        { name: 'OWASP', icon: 'https://cdn.simpleicons.org/owasp/000000' },
        { name: 'SQL', icon: 'https://cdn.simpleicons.org/mysql/4479A1' },
        { name: 'Data Structures', icon: 'https://cdn.simpleicons.org/python/3776AB' },
        { name: 'Algorithms', icon: 'https://cdn.simpleicons.org/thealgorithms/00BCB4' },
        { name: 'Design Patterns', icon: 'https://img.icons8.com/?size=100&id=2799&format=png&color=000000' },
    ],
    languages: [
        { language: 'Arabic', level: 5 }, // Native proficiency assumed
        { language: 'English', level: 4 }, // Fluent proficiency assumed
    ],
    certificates: [
        { 
            name: 'DevOps Engineer', 
            institution: 'Digital Egypt Pioneers Initiative (DEPI)', 
            period: '07/2025 – 12/2025',
            link: '??',
            image: '' // [MISSING: Certificate image]
        },
        { 
            name: 'JavaScript (Intermediate)', 
            institution: 'HackerRank', 
            period: '??', // [MISSING: Issue date]
            link: '??', // [MISSING: Certificate URL]
            image: '' // [MISSING: Certificate image]
        },
        { 
            name: 'CCNA', 
            institution: 'Cisco Academy (EELU)', 
            period: '??', // [MISSING: Completion date]
            link: '??', // [MISSING: Certificate URL]
            image: 'https://res.cloudinary.com/your_username/image/upload/v.../ccna_cert.jpg' // [MISSING: Certificate image]
        },
    ],
    projects: [
        {
            id: 1,
            title: 'Hotel Booking & Management System',
            period: '09/2024 – 06/2025',
            description: 'Developed a hotel booking system using Node.js, Express, MongoDB, and React. Implemented booking, cancellation, payment, reviews, and notifications. Built an admin dashboard to manage rooms, bookings, and generate reports.',
            technologies: ['Node.js', 'Express', 'MongoDB', 'React', 'Payment Integration'],
            logo: 'https://via.placeholder.com/100',
            images: [
                'https://res.cloudinary.com/dutwvjwtj/image/upload/v1757786965/183a49ab-e90c-4cc3-b1ec-3b2e6c0f4f1f.png',
                'https://res.cloudinary.com/dutwvjwtj/image/upload/v1757786994/f909421f-9888-446b-af73-1a9b32716a52.png',
                'https://res.cloudinary.com/dutwvjwtj/image/upload/v1757787011/97df527d-a6cd-41d1-87e6-2a4cc637eaa0.png'
            ],
            demoUrl: 'https://graduation-project-gmv6.vercel.app',
            githubUrl: 'https://github.com/shahdAhmed22/Graduation-Project'
        },
        {
            id: 2,
            title: 'Sticky Notes',
            period: '??', // [MISSING: Project date]
            description: 'Built a fullstack sticky notes app with authentication and user accounts. Implemented features for creating, editing, labeling, and color-coding notes. Designed backend APIs for managing user-specific notes with security controls.',
            technologies: ['Node.js', 'Express', 'MongoDB', 'Authentication'],
            logo: 'https://via.placeholder.com/100', // [MISSING: Project logo]
            images: [
                'https://via.placeholder.com/600x400',
            ],
            demoUrl: '??', // [MISSING: Live demo URL]
            githubUrl: '??' // [MISSING: GitHub repository URL]
        },
        {
            id: 3,
            title: 'E-commerce Backend',
            period: '??', // [MISSING: Project date]
            description: 'Built RESTful APIs using Node.js and Express for products, cart, and checkout operations. Integrated Stripe API to handle secure online payments. Implemented admin routes for adding, updating, and deleting products in MongoDB.',
            technologies: ['Node.js', 'Express', 'MongoDB', 'REST API', 'Stripe'],
            logo: 'https://via.placeholder.com/100', // [MISSING: Project logo]
            images: [
                'https://via.placeholder.com/600x400',
            ],
            demoUrl: '??', // [MISSING: Live demo URL]
            githubUrl: '??' // [MISSING: GitHub repository URL]
        },
        {
            id: 4,
            title: 'Random Quote Generator',
            period: '??', // [MISSING: Project date]
            description: 'Developed a RESTful API using Node.js and Express to serve random or filtered quotes. Integrated MongoDB for storing, managing, and performing CRUD operations on quotes.',
            technologies: ['Node.js', 'Express', 'MongoDB', 'REST API'],
            logo: 'https://via.placeholder.com/100', // [MISSING: Project logo]
            images: [
                'https://via.placeholder.com/600x400',
            ],
            demoUrl: '??', // [MISSING: Live demo URL]
            githubUrl: '??' // [MISSING: GitHub repository URL]
        },
    ],
};