export type FloatingIconKey = "linkedin" | "google-play";

export const FLOATING_LINKS: {
  key: FloatingIconKey;
  name: string;
  url: string;
  bgClassName: string;
  iconClassName: string;
}[] = [
  {
    key: "linkedin",
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/ktyudha",
    bgClassName: "bg-black",
    iconClassName: "text-white",
  },
  {
    key: "google-play",
    name: "Google Play",
    url: "https://developer.ktyudha.com",
    bgClassName: "bg-white",
    iconClassName: "text-black",
  },
];

export type Portfolio = {
  title: string;
  description: string;
  type: string;
  stack: string;
  image?: string;
};

export const PORTOFOLIOS: Portfolio[] = [
  {
    title: "Hatchery Production System",
    description:
      "Hatchery production system on web and mobile, covering receive, grading, setter, candling, hatcher, pull chick and sales, with end-to-end traceability",
    type: "Website, Mobile",
    stack: "Flutter, Riverpod, Firebase",
    image: "/assets/images/portfolio/hatchery-production.svg",
  },
  {
    title: "Easy Climate by Peternak ID",
    description:
      "Realtime sensor monitoring across 5 poultry divisions (slaughter, feedmill, broiler, breeding, hatchery), integrated with MQTT. Tracks temperature, humidity, scales and power meters, with analysis and cost estimation",
    type: "IoT, Website",
    stack: "MQTT, Realtime Monitoring",
    image: "/assets/images/portfolio/easy-climate.svg",
  },
  {
    title: "WhatsApp Messaging Gateway",
    description:
      "Custom WhatsApp messaging service with an API for sending notifications and OTP, secured with HMAC request signing",
    type: "Backend Service",
    stack: "Hono, TypeScript, HMAC",
    image: "/assets/images/portfolio/whatsapp-gateway.svg",
  },
  {
    title: "Smart Agriculture LoRa Multihop",
    description:
      "Smart agriculture system using LoRa P2P multihop with machine learning. RFM95 sensor nodes relay data through a RAK3172 gateway to MQTT and Firebase. Output is a website for soil quality criteria and network monitoring",
    type: "IoT, Website",
    stack: "LoRa P2P, RFM95, RAK3172, Machine Learning, MQTT, Firebase",
    image: "/assets/images/portfolio/smart-agriculture.svg",
  },
  {
    title: "LoRaWAN Research Project",
    description:
      "LoRaWAN project with a lecturer. Gateway built on Semtech SX1303 and Raspberry Pi 3B, devices join via OTAA on The Things Stack and ChirpStack",
    type: "IoT",
    stack:
      "LoRaWAN, SX1303, Raspberry Pi 3B, OTAA, The Things Stack, ChirpStack",
    image: "/assets/images/portfolio/lorawan.svg",
  },
  {
    title: "TKA Semi-Online Network",
    description:
      "Set up the network for semi-online TKA exams using MikroTik and VirtualBox, and served as a proctoring expert, making sure the exam ran smoothly",
    type: "Networking",
    stack: "MikroTik, VirtualBox, Proctoring",
    image: "/assets/images/portfolio/tka-network.svg",
  },
  {
    title: "IPv6 over L2TP Tunnel",
    description:
      "Implemented IPv6 over L2TP tunneling for users requiring IPv6, using MikroTik",
    type: "Networking",
    stack: "MikroTik, L2TP, IPv6",
    image: "/assets/images/portfolio/ipv6-l2tp.svg",
  },
  {
    title: "Bengkel Super Raya Teknik",
    description: "Company Profile of Bengkel Super Raya Teknik",
    type: "Website",
    stack: "Laravel, Google Analytics",
    image: "/assets/images/portfolio/superraya.svg",
  },
  {
    title: "EEPIS Telecommunication",
    description: "Official Website for D3 Telecommunication PENS",
    type: "Website",
    stack: "VueJS, Firebase",
    image: "/assets/images/portfolio/eepistelcom.svg",
  },
  {
    title: "Eklinik",
    description:
      "Digital platform that makes it easier for patients to access health services online, including registration, doctor consultations and medical record management",
    type: "Website",
    stack: "Laravel",
    image: "/assets/images/portfolio/eklinik.svg",
  },
  {
    title: "SWARM",
    description:
      "Smart Website and Realtime Monitoring for UAV KONTES ROBOT TERBANG INDONESIA 2023",
    type: "Website",
    stack: "VueJS, ExpressJs, SocketIO",
    image: "/assets/images/portfolio/swarm.svg",
  },
  {
    title: "Media ENT",
    description:
      "Digital Platform Media Explore for EEPIS News and Network Team",
    type: "Website",
    stack: "VueJS, Laravel, Inertia",
    image: "/assets/images/portfolio/mediaent.svg",
  },
  {
    title: "Cyber Response Incident Team",
    description:
      "Platform for the civitas academics of PENS who experienced cyber and network disturbances and provide education on prevention and first treatment if exposed to cyber interference",
    type: "Website",
    stack: "Laravel",
    image: "/assets/images/portfolio/cirt.svg",
  },
  {
    title: "ENT",
    description: "Official Website for EEPIS News and Network Team",
    type: "Website",
    stack: "ReactJs",
    image: "/assets/images/portfolio/ent.svg",
  },
  {
    title: "Mantenan",
    description:
      "Application used for booking photo services online, cashless payments. uses Java language and Firebase as backend",
    type: "Mobile Android",
    stack: "Java Native, Firebase",
    image: "/assets/images/portfolio/mantenan.svg",
  },
  {
    title: "Nabung",
    description:
      "Application for recording financial expenses and income according to needs Can be used for teams because there is a feature to invite friends (join) with a pocket ID",
    type: "Website",
    stack: "VueJS, Firebase",
    image: "/assets/images/portfolio/nabung.svg",
  },
  {
    title: "Smart School Internet",
    description:
      "SRVradius integration with MikroTik Hotspot allows authentication of hotspot users using an external RADIUS server.",
    type: "Networking",
    stack: "MikroTik, CentOS7",
    image: "/assets/images/portfolio/radius.svg",
  },
  {
    title: "Bandwidth Test with PHP & MySQL",
    description: "Monitoring Bandwidth MikroTik on Website",
    type: "Networking",
    stack: "MikroTik, Debian",
    image: "/assets/images/portfolio/ojm.svg",
  },
];

export const EXPERIENCES: {
  company: string;
  mode?: "Remote" | "Onsite";
  position: { job: string; date: string }[];
}[] = [
  {
    company: "PT Dinamika Megatama Citra",
    mode: "Onsite",
    position: [{ job: "Programmer", date: "Aug 2025 - Present" }],
  },
  {
    company: "PT Aksamedia Mulia Digital",
    mode: "Remote",
    position: [
      { job: "Backend - Web Developer", date: "Feb 2024" },
      { job: "Fullstack - Web Developer", date: "Aug 2024 - Present" },
    ],
  },
  {
    company: "PT Sekawan Media Informatika",
    position: [{ job: "Fullstack - Web Developer", date: "Apr - May 2024" }],
  },
  {
    company: "EEPIS Flying Robot for Indonesia",
    position: [{ job: "Software Engineer", date: "Apr - Sep 2023" }],
  },
  {
    company: "Surabaya Dev",
    position: [{ job: "Software Engineer", date: "Feb - Dec 2023" }],
  },
  {
    company: "EEPIS News and Network Team",
    position: [
      { job: "Fullstack Web Developer - Webmaster", date: "Okt 2022" },
      { job: "Coordinator", date: "Dec 2023" },
    ],
  },
  {
    company: "PT Media Lintas Data",
    position: [{ job: "IT Technical Support", date: "Jul 2020" }],
  },
  {
    company: "SMKN 1 Pungging Mojokerto",

    position: [
      { job: "Computer Lab Assistant", date: "Sep 2019" },
      { job: "IT Technical Support", date: "Sep 2019" },
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    year: 2024,
    title: "Intern MSIB Batch 7 at Aksamedia – Kemdikbud",
    description: ` Joined PT Aksamedia Mulia Digital as a Fullstack Developer through
              the MSIB Batch 7 program, competing with students from all over
              Indonesia. Gained valuable experience working on both frontend and
              backend development.`,
  },
  {
    year: 2023,
    title: "Funded by Creative Student Program – Innovative Work (Puspresnas)",
    description: `Got funding for the Creative Student Program with the project
              "Energy Efficiency Monitoring System for Electric Motorcycles." I
              helped by designing the UI and managing the social media.`,
  },
  {
    year: 2023,
    title:
      "Finalist in Indonesia Flying Robot Contest – Ground Control Station",
    description: `Became a finalist in the Indonesia Flying Robot Contest,
              specifically in the Technology Development Ground Control Station
              category. I contributed by creating a smart website and a
              real-time monitoring system for the project.`,
  },
  {
    year: 2023,
    title: "Finalist Networking Competition - IONIC",
    description: `Competed as a finalist in the Networking Competition – IONIC,
              hosted by Politeknik Elektronika Negeri Surabaya, at the
              university student level, showcasing skills in networking and
              technology.`,
  },
  {
    year: 2023,
    title: " 1st Place in Tampilan Website – Polytechnic Creative Festival",
    description: `Won 1st place in the Website Design category at the Polytechnic
              Creative Festival, organized by the Student Coordinating Board of
              Polytechnic Institutions across Indonesia.`,
  },
  {
    year: 2022,
    title: "1st Place Networking Competition - Aitif 8.3",
    description: `Won 1st place Networking Competition between Computer and Network
              Engineering Vocational Schools. National level. Event by Institute
              Teknologi & Bisnis Asia Malang`,
  },
  {
    year: 2022,
    title: "Participant at Olimpyc Skills IT Network System Admin",
    description: `Ranking 6 of 51 participant Olimpyc Skills IT Network System
              Administration. Wilayah Kerja 3 Jawa Timur level`,
  },
  {
    year: 2020,
    title: "Finalis at Olimpiade Jaringan Mikrotik - APJII",
    description: `Best of 15 Networking Olympiad between Computer and Network
              Engineering Vocational Schools. National level`,
  },
];

export const SKILLS = [
  {
    title: "Frontend",
    items: [
      "TypeScript",
      "React",
      "Vue",
      "jQuery",
      "Axios",
      "Zustand",
      "TailwindCSS",
      "Bootstrap",
      "UI Layouting & Design",
    ],
  },
  {
    title: "Backend & Architecture",
    items: [
      "Laravel",
      "CodeIgniter",
      "Express",
      "Hono",
      "RESTful API",
      "Concurrency (Async Await)",
      "MVC",
      "MVP",
      "Repository Pattern",
      "Clean Architecture",
    ],
  },
  {
    title: "Mobile",
    items: [
      "Flutter",
      "Firebase Cloud Messaging",
      "Firebase App Distribution",
      "Google Play Console",
      "Fastlane",
    ],
  },
  {
    title: "DevOps & Tools",
    items: [
      "Docker",
      "GitHub Actions",
      "GitLab CI",
      "Deployer",
      "AWS EC2",
      "Apache Kafka",
      "Debezium",
      "GitHub",
      "GitLab",
      "Trello",
      "Notion",
      "Google Analytics",
      "Google Ads",
    ],
  },
  {
    title: "Network & Infrastructure",
    items: [
      "MikroTik RouterOS",
      "Cisco IOS",
      "VLAN",
      "Routing",
      "Firewall",
      "VPN",
      "Squid Proxy",
      "Proxmox VE",
      "Zabbix",
      "The Dude",
      "Linux",
      "Windows Server",
    ],
  },
  {
    title: "IoT & Protocols",
    items: [
      "Raspberry Pi",
      "ESP32",
      "STM32",
      "MQTT",
      "Socket.IO",
      "MAVLink",
      "LoRa",
      "LoRaWAN",
    ],
  },
];

const simpleIcon = (slug: string) => `https://cdn.simpleicons.org/${slug}`;
const devIcon = (slug: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${slug}/${slug}-original.svg`;

export const SKILL_ICONS: Record<string, string> = {
  Laravel: devIcon("laravel"),
  CodeIgniter: simpleIcon("codeigniter"),
  TypeScript: devIcon("typescript"),
  React: devIcon("react"),
  Vue: devIcon("vuejs"),
  Express: devIcon("express"),
  Hono: simpleIcon("hono"),
  Flutter: devIcon("flutter"),
  jQuery: devIcon("jquery"),
  Axios: simpleIcon("axios"),
  TailwindCSS: devIcon("tailwindcss"),
  Bootstrap: devIcon("bootstrap"),
  Docker: devIcon("docker"),
  "GitHub Actions": devIcon("githubactions"),
  "GitLab CI": devIcon("gitlab"),
  Fastlane: simpleIcon("fastlane"),
  "AWS EC2": devIcon("amazonwebservices"),
  "Apache Kafka": simpleIcon("apachekafka"),
  "Firebase Cloud Messaging": devIcon("firebase"),
  "Firebase App Distribution": devIcon("firebase"),
  "Google Play Console": simpleIcon("googleplay"),
  "MikroTik RouterOS": simpleIcon("mikrotik"),
  "Cisco IOS": simpleIcon("cisco"),
  "Proxmox VE": simpleIcon("proxmox"),
  Linux: devIcon("linux"),
  "Windows Server": devIcon("windows8"),
  "Raspberry Pi": devIcon("raspberrypi"),
  ESP32: simpleIcon("espressif"),
  STM32: simpleIcon("stmicroelectronics"),
  MQTT: simpleIcon("mqtt"),
  "Socket.IO": simpleIcon("socketdotio"),
  GitHub: devIcon("github"),
  GitLab: devIcon("gitlab"),
  Trello: devIcon("trello"),
  Notion: devIcon("notion"),
  "Google Analytics": simpleIcon("googleanalytics"),
  "Google Ads": simpleIcon("googleads"),
};

export const PROFILE = {
  name: "Kurniawan Try Yudha",
  location: "Surabaya, Indonesia",
  email: "ktyoedha@gmail.com",
  phone: "+62 858-4825-0548",
  whatsapp: "6285848250548",
  linktree: "https://linktr.ee/ktyudha",
  school: "Politeknik Elektronika Negeri Surabaya",
  major: "Telecommunication Engineering",
  /** Urut dari jenjang paling awal ke terbaru */
  education: [
    {
      short: "D3",
      level: "Associate's Degree",
      from: "2022",
      to: "2025",
      gpa: "3.69" as string | null,
      honors: "Cum Laude" as string | null,
      status: null as string | null,
      progress: null as number | null,
    },
    {
      short: "STr",
      level: "Bachelor's Degree",
      from: "2025",
      to: null as string | null,
      gpa: null as string | null,
      honors: null as string | null,
      status: "Final semester" as string | null,
      /** Persentase progres studi (0-100), hanya untuk yang belum selesai */
      progress: 95 as number | null,
    },
  ],
};
