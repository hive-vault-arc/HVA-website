const questions = {
  "en": [
    [
      "What does Hive Vault Arc do?",
      "We help organizations improve how they work. One team brings together strategy, AI engineering, software development, cloud infrastructure, and managed operations, from the first assessment through ongoing improvements after launch."
    ],
    [
      "What is the ARC Program?",
      "ARC is how we deliver transformation projects. We Assess how you operate and what is slowing you down, Re-engineer the processes and systems that need to change, and Command the live operation by stabilizing and improving it."
    ],
    [
      "Does Hive Vault Arc build WhatsApp AI agents?",
      "Yes. We build multilingual agents on the WhatsApp Business API to qualify leads, support customers, and automate sales workflows. They retain relevant conversation context and can update your CRM directly."
    ],
    [
      "Is Hive Vault Arc an AI company, a consulting firm, or a software agency?",
      "We are a technology transformation partner. The team that helps you decide what to change can also build the software, deploy it, and operate it after launch."
    ],
    [
      "What kinds of AI solutions does Hive Vault Arc build?",
      "We build customer-facing agents, internal workflow automation, lead qualification and routing, and dashboards that help teams make decisions. We connect these systems to the CRM, calendars, and data your teams work with."
    ]
  ],
  "fr": [
    [
      "Que fait Hive Vault Arc ?",
      "Nous aidons les organisations à améliorer leur façon de travailler. Une seule équipe réunit le conseil stratégique, l’ingénierie IA, le développement logiciel, l’infrastructure cloud et les services managés, du diagnostic initial aux améliorations après la mise en production."
    ],
    [
      "Qu’est-ce que le programme ARC ?",
      "ARC structure nos projets de transformation en trois étapes. Assess évalue vos opérations et leurs contraintes. Re-engineer repense les processus et les systèmes. Command stabilise et améliore les opérations après le lancement."
    ],
    [
      "Hive Vault Arc crée-t-il des agents IA sur WhatsApp ?",
      "Oui. Nous développons des agents multilingues sur l’API WhatsApp Business pour qualifier les prospects, accompagner les clients et automatiser les processus commerciaux. Ils conservent le contexte pertinent des échanges et peuvent mettre à jour votre CRM."
    ],
    [
      "Hive Vault Arc est-il un cabinet de conseil, une entreprise d’IA ou une agence logicielle ?",
      "Nous sommes un partenaire de transformation technologique. L’équipe qui vous aide à définir les changements peut aussi développer, déployer et exploiter les solutions après le lancement."
    ],
    [
      "Quels types de solutions IA Hive Vault Arc développe-t-il ?",
      "Nous concevons des agents pour vos clients, des automatisations internes, des systèmes de qualification et d’orientation des prospects, ainsi que des tableaux de bord d’aide à la décision. Ces solutions se connectent à vos CRM, calendriers et sources de données."
    ]
  ]
};

export function coreQuestion(index, field) {
  const language = document.documentElement.lang.startsWith("fr") ? "fr" : "en";
  return questions[language][index][field];
}
