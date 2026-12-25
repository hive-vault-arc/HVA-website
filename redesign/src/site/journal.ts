export type JournalArticle = {
  slug: string;
  title: string;
  category: string;
  label: string;
  summary: string;
  author: string;
  role: string;
  avatar?: string;
  image: string;
  imageAlt: string;
  source?: string;
  sections: { heading: string; text: string }[];
};

export const journalArticles: JournalArticle[] = [
  {
    slug: "immoworld-crm-from-enquiry-to-visit",
    title: "Immoworld CRM: from enquiry to visit",
    category: "Case study",
    label: "Project notes",
    summary: "A closer look at how a real estate CRM connects incoming enquiries, property visits and follow-up.",
    author: "Ali Amrani",
    role: "H.V.A",
    avatar: "/media/hva-founder-ali.webp",
    image: "/media/immoworld-journal-cover.webp",
    imageAlt: "Immoworld CRM performance dashboard with pipeline and activity charts",
    sections: [
      { heading: "The workflow", text: "Real estate teams need to keep enquiries, properties, visits and deals connected. Immoworld CRM brings these records together so agents can follow a lead through the next steps." },
      { heading: "Connecting WhatsApp", text: "The platform includes a WhatsApp assistant that can qualify incoming enquiries and create CRM records. The team can then continue the conversation using the information captured in the system." },
      { heading: "Making the next step visible", text: "Visits, tasks and deal stages give the team a shared view of what needs attention. Managers can review the pipeline while agents work on their own follow-up." },
    ],
  },
  {
    slug: "clear-customer-handoffs",
    title: "What makes a customer handoff clear?",
    category: "Operations",
    label: "Team notes",
    summary: "A practical way to keep context intact when a customer moves between teams.",
    author: "Oubaye El Ghammat",
    role: "H.V.A",
    avatar: "/media/hva-founder-oubaye.webp",
    image: "/media/hva-capability-tech-systems.webp",
    imageAlt: "Connected digital systems illustrated with linked glass modules",
    sections: [
      { heading: "Capture the context", text: "Record what the customer asked for, what has already been agreed and what the next person needs to do. A short summary helps the next team pick up the conversation." },
      { heading: "Name the next owner", text: "Give each handoff an owner and a next action. Keep the information in the system the team already uses, with a way to flag missing details." },
    ],
  },
  {
    slug: "before-investing-in-a-business-system",
    title: "Before you invest in a new business system",
    category: "Strategy",
    label: "Team notes",
    summary: "Start with the work your team does every day and identify where a new system could help.",
    author: "Khalid Chalhi",
    role: "H.V.A",
    image: "/media/hva-capability-white-data.webp",
    imageAlt: "Blue and gold flowing layers on a light background",
    sections: [
      { heading: "Map the current work", text: "Follow one common request from start to finish. Note the tools involved, where information is copied and where people wait for a decision." },
      { heading: "Define the outcome", text: "Agree on the problem to solve and how the team will recognize improvement. That gives you a basis for comparing changes to your current tools with a new system." },
    ],
  },
  {
    slug: "when-automation-needs-a-human-decision",
    title: "When automation needs a human decision",
    category: "Automation",
    label: "Team notes",
    summary: "How to decide which steps can run automatically and which should stay with your team.",
    author: "Ali Amrani",
    role: "H.V.A",
    avatar: "/media/hva-founder-ali.webp",
    image: "/media/hva-capability-tech-automation.webp",
    imageAlt: "Three connected modules illustrating an automated workflow",
    sections: [
      { heading: "Set the boundaries", text: "Automate repeatable steps with clear inputs and outcomes. Identify decisions that need judgment, permission or a conversation before an action is taken." },
      { heading: "Plan the handoff", text: "When information is incomplete or an action falls outside the agreed rules, send the case to an owner with its context. Keep a record of the decision so the team can improve the workflow." },
    ],
  },
  {
    slug: "fix-the-workflow-before-ai", title: "Fix the workflow before you add AI",
    category: "Perspective", label: "AI & automation", author: "Hive Vault Arc Editorial", role: "Technology transformation",
    summary: "A practical look at the ownership, data and escalation decisions to make before introducing AI.",
    image: "/media/hva-capability-tech-automation.webp", imageAlt: "Connected modules illustrating a workflow",
    source: "https://hivevaultarc.com/insights/perspectives/fix-the-workflow-before-ai",
    sections: [
      { heading: "Map the work first", text: "Follow a request from first contact to completion. Identify the source of information, the owner of each step and the exceptions that need a person." },
      { heading: "Choose a focused use case", text: "A first pilot can handle a repeatable task such as collecting enquiry details or routing appointments. Agree on a measure of success and define when the system should escalate." },
      { heading: "Review after launch", text: "Monitor response quality, missed requests and handoffs. Use what the team learns to refine the workflow and decide where automation can help next." },
    ],
  },
  {
    slug: "consulting-engineering-one-loop", title: "Consulting and engineering must stay in one loop",
    category: "Perspective", label: "Strategy & execution", author: "Hive Vault Arc Editorial", role: "Technology transformation",
    summary: "Why diagnosis, architecture, delivery and operations need a shared understanding of the business.",
    image: "/media/hva-capability-tech-systems.webp", imageAlt: "Connected infrastructure modules",
    source: "https://hivevaultarc.com/insights/perspectives/consulting-engineering-one-loop",
    sections: [
      { heading: "Keep the business context", text: "A handoff can lose the reasons behind a requirement. Keeping delivery teams close to discovery helps them understand the constraints and decisions that shaped the plan." },
      { heading: "Connect decisions to delivery", text: "Architecture, data and user experience choices affect daily work. Review those choices against the operating goals throughout implementation." },
      { heading: "Continue into operations", text: "After launch, monitoring and team feedback reveal where the system needs attention. The ARC approach connects assessment, re-engineering and ongoing command." },
    ],
  },
  {
    slug: "custom-digital-solutions", title: "Why custom digital solutions outperform off-the-shelf software",
    category: "Blog", label: "Strategy & execution", author: "Hive Vault Arc Research Team", role: "Technology consulting",
    summary: "Explore how a tailored system can support the particular workflows and constraints of a business.",
    image: "/media/hva-capability-tech-products.webp", imageAlt: "Digital product modules",
    source: "https://hivevaultarc.com/blog/custom-digital-solutions-business-transformation",
    sections: [
      { heading: "Start with the operating context", text: "A standard product can be a useful starting point. As workflows, approvals and integrations become more specific, teams should assess where a tailored system could reduce manual work." },
      { heading: "Consider the full lifecycle", text: "Compare the effort of adapting existing tools with the cost of building and maintaining a custom solution. Include integration, adoption and ongoing support in the decision." },
    ],
  },
];
