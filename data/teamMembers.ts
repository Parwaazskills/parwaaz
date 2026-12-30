export type TeamMember = {
  name: string;
  role: string;
  img: string;
  linkedin?: string;  // optional LinkedIn profile URL
};

export const teamMembers: TeamMember[] = [
  {
    name: "SHAHBAN SHOUKAT",
    role: "Co-Founder",
    img: "/team-shahban.webp",
    linkedin: "https://www.linkedin.com/in/shahban-shoukat-a50321250/",
  },
  {
    name: "SHERJEEL USMANI",
    role: "Co-Founder",
    img: "/team-sharjeel.webp",
    linkedin: "https://www.linkedin.com/in/muhammad-sherjeel-pasha-usmani-21444665/",
  },
  {
    name: "OMAR NAEEM",
    role: "Investment Advisor",
    img: "/team-omar.webp",
    linkedin: "https://www.linkedin.com/",
  },
  {
    name: "SALMAN FAYYAZ",
    role: "Head Marketing & Growth",
    img: "/team-salman.webp",
    linkedin: "https://www.linkedin.com/in/salmanfayyaz/",
  },
];
