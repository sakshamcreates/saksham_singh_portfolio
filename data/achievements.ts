export interface Achievement {
  id: string;
  title: string;
  icon: string;
  colorClass: string;
}

export const achievements: Achievement[] = [
  {
    id: "axis-hacksprint-2",
    title: "Second Runner-Up (3rd Place) • Axis HackSprint 2.0 • ₹5,000 cash prize",
    icon: "trophy",
    colorClass: "text-yellow-600 dark:text-yellow-400",
  },
  {
    id: "gandhigiri-exhibition",
    title: "Second Prize • Gandhigiri Annual Exhibition, Axis Colleges • ₹3,100 cash prize",
    icon: "medal",
    colorClass: "text-blue-600 dark:text-blue-400",
  },
  {
    id: "medha-nit-delhi",
    title: "Top 10 Finalist • MEDHA AI/ML Hackathon, NIT Delhi",
    icon: "award",
    colorClass: "text-purple-600 dark:text-purple-400",
  },
  {
    id: "college-entrepreneurship-launchpad",
    title: "🥇 1st Prize Winner — College Entrepreneurship Launchpad,(₹1500 prize)",
    icon: "trophy",
    colorClass: "text-yellow-600 dark:text-yellow-400",
  },
  {
    id: "cm-yuva-pitch-msme",
    title:
      "Selected among Top 30 out of 500+ startup teams at CM YUVA Pitch by MSME, Cash Prize ₹10,000",
    icon: "medal",
    colorClass: "text-blue-600 dark:text-blue-400",
  },
];

export const achievementTags = ["Startup", "AI", "Full Stack", "Innovation"];
