export const projectDetails: Record<string, {
  context: string; challenge: string; approach: string; deliverables: string[]; outcome: string; industry: string; visual?: string;
}> = {
  immoworld: {
    context: "Immoworld brings property enquiries, visits and sales follow-up into one CRM for real estate teams.",
    challenge: "Property enquiries arrive through different channels. The team needed a shared view of each prospect, the property involved and the next action.",
    approach: "The CRM connects incoming enquiries to contact records, visit scheduling and deal stages. A WhatsApp assistant helps qualify enquiries and create records for the team to review.",
    deliverables: ["Enquiry and contact management", "WhatsApp enquiry intake", "Visit and pipeline tracking", "Activity reporting"],
    outcome: "The team can follow a prospect from the first enquiry through visits and sales follow-up in a shared system.",
    industry: "Real estate", visual: "/media/partners/immoworld-workspace.webp",
  },
  alwissam: {
    context: "ALWISSAM’s multilingual website helps visitors explore Hajj and Umrah programmes and make an enquiry.",
    challenge: "Visitors needed a clear way to compare pilgrimage programmes and understand how to get in touch.",
    approach: "The site organizes programme information and enquiry pathways across languages, helping visitors find the details they need.",
    deliverables: ["Multilingual website", "Hajj and Umrah programme information", "Enquiry pathways"],
    outcome: "Visitors can explore the available programmes and start an enquiry through the website.",
    industry: "Travel services",
  },
  "premium-advice": {
    context: "Premium Advice & Training’s digital learning platform supports training discovery and participant workflows.",
    challenge: "Training operations need to connect programme information, participant onboarding and learning progress.",
    approach: "The platform brings programme discovery and controlled onboarding together with course delivery, assessments and administrative review.",
    deliverables: ["Programme discovery", "Participant onboarding", "Learning delivery and assessments", "Progress administration"],
    outcome: "The platform supports participants and administrators across the learning journey.",
    industry: "Education & training", visual: "/media/partners/premium-academy.webp",
  },
  "tarik-rami": {
    context: "Tarik Rami Immobilier’s CRM brings property projects, prospects and follow-up into a shared workspace.",
    challenge: "The team needed to keep property enquiries, client records and visit follow-up connected across daily sales work.",
    approach: "The CRM organizes property and prospect records alongside next actions and visits, giving the team a common place to follow up.",
    deliverables: ["Property project records", "Client and prospect management", "Visit tracking", "Sales follow-up"],
    outcome: "The delivered workspace supports the team’s ongoing property enquiries and follow-up.",
    industry: "Real estate", visual: "/media/partners/tarik-workspace.webp",
  },
};
