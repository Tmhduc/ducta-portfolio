const portfolioData = {
  name: "Duc Minh Ta",
  title: "CS Honours Co-op @ SFU · Full-Stack Developer",
  about:
    "Computing Science Honours co-op student at Simon Fraser University, graduating 2027. I work mostly on the server side: REST APIs, authentication, databases, and getting the whole thing deployed. Open to co-op and new grad software roles.",
  avatarUrl: "", // add a headshot path here, or leave empty to hide the avatar
  resumeUrl: "", // e.g. "assets/Duc-Minh-Ta-Resume.pdf" once you commit the PDF

  social: {
    github: "https://github.com/Tmhduc",
    linkedin: "https://linkedin.com/in/ductmh",
    website: "",
    twitter: "",
  },

  skills: [
    "C++",
    "C#",
    "Java",
    "Python",
    "JavaScript",
    "TypeScript",
    "SQL",
    "ASP.NET Core",
    "Entity Framework Core",
    "Angular",
    "React",
    "Svelte",
    "Node.js",
    "Express",
    "Spring",
    "Zustand",
    "Axios",
    "PostgreSQL",
    "xUnit",
    "Moq",
    "Pytest",
    "Robot Framework",
    "Postman",
    "Docker",
    "nginx",
    "Git",
    "GitHub Actions",
    "Azure",
    "Azure DevOps",
    "DigitalOcean",
    "Ubuntu Linux",
  ],

  projects: [
    {
      title: "DatingApp",
      description:
        "Full-stack dating application on an ASP.NET Core REST API with an Angular front end and Entity Framework Core underneath. Auth is JWT with HTTP interceptors and Angular route guards, so access control is enforced on both the client and the server rather than trusting one side.",
      tags: ["ASP.NET Core", "Angular", "EF Core", "JWT"],
      link: "", // TODO: live demo URL, or leave empty to hide the button
      repo: "", // TODO: paste the GitHub repo URL
      image: "", // TODO: screenshot path, e.g. "assets/datingapp.png"
    },
    {
      title: "goSisu, course registration system",
      description:
        "Course registration site in React and Express that lets students enrol and track degree progress with less friction than the system it replaces. The PostgreSQL schema models accounts, courses, and registrations, with indexing chosen for the queries that actually ran. Frontend and backend are containerised so development and production behave the same.",
      tags: ["React", "Express.js", "PostgreSQL", "Docker"],
      link: "",
      repo: "",
      image: "",
    },
  ],

  experience: [
    {
      role: "Full-Stack Developer Intern",
      company: "FPT Americas",
      url: "",
      start: "May 2026",
      end: "Aug 2026",
      location: "Remote, Coquitlam BC",
      description:
        "Backend and deployment work on client-facing applications built on ASP.NET Core.",
      highlights: [
        "Built RESTful web APIs for client applications with ASP.NET Core",
        "Configured a GitHub Actions CI/CD pipeline so every push was checked before reaching the Azure environment",
        "Wrote a unit test suite with xUnit and Moq covering service-layer logic against in-memory EF Core databases, which is where most edge cases surfaced",
        "Stood up PostgreSQL on DigitalOcean as the persistent store, managing schema changes through EF Core migrations",
        "Containerised and deployed the full ASP.NET Core and React app to DigitalOcean with Docker behind an nginx reverse proxy",
      ],
    },
    {
      role: "Software Development Intern",
      company: "Harmony ES",
      url: "",
      start: "May 2025",
      end: "Aug 2025",
      location: "Hanoi, Vietnam",
      description:
        "Front-end work across admin and user-facing interfaces in a sprint-based team.",
      highlights: [
        "Built scalable admin and user interfaces in TypeScript and React",
        "Used Material UI and Tailwind to hold a consistent theme across devices",
        "Validated REST endpoints in Postman to confirm data flow between front end and back end",
        "Managed versioning and collaboration in Git and GitHub, with Jira tracking sprint workflows",
      ],
    },
  ],

  education: [
    {
      school: "Simon Fraser University",
      degree: "B.Sc. Computer Science Honours, Co-op",
      start: "Sep 2022",
      end: "Sep 2027",
      location: "Burnaby, Canada",
      gpa: "3.39",
      highlights: [
        // "CMPT 431 Distributed Systems: parallelised graph workloads in C++ with pthreads and MPI, then measured where the partitioning stopped paying for itself",
        // "CMPT 371 Data Communications and Networking: application through data link layers, Wireshark on live traffic, socket programming in C++",
      ],
    },
    {
      school: "Aalto University",
      degree: "Exchange Semester",
      start: "Sep 2025",
      end: "Dec 2025",
      location: "Espoo, Finland",
      gpa: "",
      highlights: [
        "Software Testing and Quality Assurance: configured an Azure DevOps CI pipeline that ran test suites for the Oscar commerce project automatically",
        "Designed and executed test cases for git2net, an open source project, on WSL in a team of six",
        "Network Security: TLS 1.3, WPA3, WireGuard, and post-quantum key exchange, with hands-on packet capture analysis",
      ],
    },
  ],

  contact: {
    email: "dmt12@sfu.ca",
    phone: "+1 (236) 308-3138",
    linkedin: "https://linkedin.com/in/ductmh",
    github: "https://github.com/Tmhduc",
  },
};

export default portfolioData;