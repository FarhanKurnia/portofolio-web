const projects = [
  {
    id: 1,
    name: "Data Masking Tool",
    period: "Mar 2026",
    description: "Full-stack data masking application with configurable rules to anonymize production data for realistic, safer staging and development workflows. Its stateless Go backend provides secure database access without exposing production data directly.",
    techStack: ["Golang", "React.js", "PostgreSQL", "RESTful API"],
    liveDemo: "#",
    repositories: [
      { label: "Backend source", url: "https://github.com/FarhanKurnia/masking-tool-backend" },
      { label: "Frontend source", url: "https://github.com/FarhanKurnia/masking-tool-frontend" }
    ]
  },
  {
    id: 2,
    name: "Split Bill App",
    period: "Mar 2025",
    description: "Responsive bill-splitting app with real-time calculations, configurable tax and discount distribution, and downloadable bill summaries.",
    techStack: ["React.js", "Tailwind CSS", "DaisyUI"],
    liveDemo: "#",
    repositories: [
      { label: "Source code", url: "https://github.com/FarhanKurnia/split-bill-react" }
    ]
  },
  {
    id: 3,
    name: "Habbie Aromatic E-commerce",
    period: "Jul — Sep 2023",
    description: "Client e-commerce platform built from scratch, with product catalog, cart and checkout, admin tools for products and orders, and automatic payment status updates through Midtrans.",
    techStack: ["Laravel", "Tailwind CSS", "MySQL", "Midtrans"],
    liveDemo: "https://habbie.co.id/",
    repositories: []
  },
  {
    id: 4,
    name: "Customer Care Officer Application",
    period: "Sep 2022 — Feb 2023",
    description: "Thesis project: Lumen REST APIs for customer-care workflows, backed by PostgreSQL with JWT authentication and real-time updates through Pusher.",
    techStack: ["Lumen", "PostgreSQL", "JWT", "Pusher"],
    liveDemo: "#",
    repositories: [
      { label: "Source code", url: "https://github.com/FarhanKurnia/REST-API-CCO-LUMEN" }
    ]
  },
  {
    id: 5,
    name: "Islamic Prayer Collection App",
    period: "Mar — Jun 2022",
    description: "Flutter mobile app for browsing Islamic prayers, using Firebase Authentication and Firestore alongside external HTTP APIs.",
    techStack: ["Flutter", "Firebase", "Dart"],
    liveDemo: "#",
    repositories: [
      { label: "Source code", url: "https://github.com/FarhanKurnia/FrameworkWebP6" }
    ]
  },
  {
    id: 6,
    name: "Digital Data Center Guestbook",
    period: "Mar — May 2022",
    description: "Laravel visitor-management app built during a CitraNet internship, covering database design, validation, authentication, and CRUD workflows.",
    techStack: ["Laravel", "MySQL", "Bootstrap"],
    liveDemo: "#",
    repositories: [
      { label: "Source code", url: "https://github.com/FarhanKurnia/DC-Visitor" }
    ]
  }
];

export default projects;