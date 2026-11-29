export type WorkMode = "Remote" | "Hybrid" | "In-office";

export type Job = {
  slug: string;
  title: string;
  openings: number;
  workMode: WorkMode;
  location: string;
  team: string;
  employmentType: string;
  summary: string;
  description: string;
  services: string[];
  responsibilities: string[];
  requirements: string[];
  niceToHaves: string[];
  compensation: string[];
  whatWeOffer: string[];
  applicationPrompt: string;
  applicationDeadline?: string;
};

// Keep this static list current until a jobs database is added.
export const openJobs: Job[] = [
  {
    slug: "commission-based-sales-partner",
    title: "Sales Partner (Commission-Based)",
    openings: 10,
    workMode: "Remote",
    location: "EU/UK",
    team: "Sales & Marketing",
    employmentType: "Commission-based partnership",
    summary: "Help businesses find and adopt technology solutions at Zero Index. This is a commission-only opportunity with flexible remote working and support from our technical team.",
    description: "Zero Index is building technology solutions that help businesses solve operational and technical problems. We’re looking for ambitious sales partners who can identify businesses that need these solutions, start conversations with decision-makers, and help turn suitable conversations into paying clients.",
    services: [
      "Data engineering and cloud solutions",
      "Business process automation",
      "AI-powered voice and chat agents",
      "Booking and appointment systems",
      "Custom software development",
    ],
    responsibilities: [
      "Identify businesses that could benefit from technology solutions.",
      "Initiate conversations with business decision-makers.",
      "Understand a prospect’s needs and connect them with relevant Zero Index services.",
      "Help move qualified conversations through to paying clients.",
      "Build and manage your own sales pipeline.",
    ],
    requirements: [
      "Communicate clearly and build rapport with people.",
      "Be comfortable initiating conversations and selling.",
      "Be able to recognize business opportunities and follow them through.",
      "A technical background is not required.",
    ],
    niceToHaves: [
      "This may suit experienced salespeople, freelancers, entrepreneurs, or anyone confident connecting businesses with useful solutions.",
    ],
    compensation: [
      "Commission only. There is no fixed salary or monthly earning guarantee.",
      "You earn commission for clients you successfully bring in and convert.",
      "There is no cap on total commission. The more business you bring in, the more you can earn; earnings depend on the value and nature of each deal.",
      "The commission structure will be agreed before you start.",
    ],
    whatWeOffer: [
      "Access to a range of technology services to sell.",
      "Technical and delivery support from the Zero Index team.",
      "Sales materials and guidance.",
      "The opportunity to work remotely and build your own pipeline flexibly.",
    ],
    applicationPrompt: "Please share a little about yourself, your sales experience, and how you would approach finding clients.",
  },
];
