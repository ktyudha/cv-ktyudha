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

export const PORTOFOLIOS = [
  {
    title: "Bengkel Super Raya Teknik",
    description: "Company Profile of Bengkel Super Raya Teknik",
    type: "Website",
    stack: "Laravel, Google Analytics",
    image: "/assets/images/portfolio/superraya.jpg",
  },
  {
    title: "EEPIS Telecommunication",
    description: "Official Website for D3 Telecommunication PENS",
    type: "Website",
    stack: "VueJS, Firebase",
    image: "/assets/images/portfolio/eepistelcom.jpg",
  },
  {
    title: "Eklinik",
    description:
      "Digital platform that makes it easier for patients to access health services online, including registration, doctor consultations and medical record management",
    type: "Website",
    stack: "Laravel",
    image: "/assets/images/portfolio/eklinik.jpg",
  },
  {
    title: "SWARM",
    description:
      "Smart Website and Realtime Monitoring for UAV KONTES ROBOT TERBANG INDONESIA 2023",
    type: "Website",
    stack: "VueJS, ExpressJs, SocketIO",
    image: "/assets/images/portfolio/swarm.jpg",
  },
  {
    title: "Media ENT",
    description:
      "Digital Platform Media Explore for EEPIS News and Network Team",
    type: "Website",
    stack: "VueJS, Laravel, Inertia",
    image: "/assets/images/portfolio/mediaent.jpg",
  },
  {
    title: "Cyber Response Incident Team",
    description:
      "Platform for the civitas academics of PENS who experienced cyber and network disturbances and provide education on prevention and first treatment if exposed to cyber interference",
    type: "Website",
    stack: "Laravel",
    image: "/assets/images/portfolio/cirt.jpg",
  },
  {
    title: "ENT",
    description: "Official Website for EEPIS News and Network Team",
    type: "Website",
    stack: "ReactJs",
    image: "/assets/images/portfolio/ent.jpg",
  },
  {
    title: "Mantenan",
    description:
      "Application used for booking photo services online, cashless payments. uses Java language and Firebase as backend",
    type: "Mobile Android",
    stack: "Java Native, Firebase",
    image: "/assets/images/portfolio/mantenan.jpg",
  },
  {
    title: "Nabung",
    description:
      "Application for recording financial expenses and income according to needs Can be used for teams because there is a feature to invite friends (join) with a pocket ID",
    type: "Website",
    stack: "VueJS, Firebase",
    image: "/assets/images/portfolio/nabung.jpg",
  },
  {
    title: "Smart School Internet",
    description:
      "SRVradius integration with MikroTik Hotspot allows authentication of hotspot users using an external RADIUS server.",
    type: "Networking",
    stack: "MikroTik, CentOS7",
    image: "/assets/images/portfolio/radius.jpg",
  },
  {
    title: "Bandwidth Test with PHP & MySQL",
    description: "Monitoring Bandwidth MikroTik on Website",
    type: "Networking",
    stack: "MikroTik, Debian",
    image: "/assets/images/portfolio/ojm.jpg",
  },
];

export const EXPERIENCES = [
  // {
  //   company: "PT Dinamika Megatama Citra",
  //   position: [
  //     { job: "Programmer", date: "Aug 2025 - Present" },
  //   ],
  // },
  {
    company: "PT Aksamedia Mulia Digital",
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
