const { shell, en, fr } = require('./render_case_studies.cjs');
const fs = require('node:fs');
const path = require('node:path');

const focus = {
  en: [
    ['Map the workflow', 'Identify the handoffs, decisions, and data sources involved. Agree on what a better outcome would look like before choosing what to build.'],
    ['Build around the tools people use', 'Keep the operational requirements visible throughout design and delivery. Plan for permissions, integrations, and the exceptions that need human review.'],
    ['Prepare for day-to-day operation', 'Agree on who owns the workflow, how staff report issues, and which measures help the team decide what to improve next.'],
  ],
  fr: [
    ['Cartographier le processus', 'Identifiez les transferts, les décisions et les sources de données. Définissez le résultat attendu avant de choisir la solution à construire.'],
    ['Partir des outils utilisés par les équipes', 'Intégrez les besoins opérationnels dès la conception. Prévoyez les autorisations, les intégrations et les exceptions qui nécessitent une intervention humaine.'],
    ['Préparer l’exploitation au quotidien', 'Définissez qui pilote le processus, comment les équipes signalent les problèmes et quels indicateurs orientent les prochaines améliorations.'],
  ],
};

const pages = [
  {
    route: 'blog', title: ['Insights', 'Articles'],
    description: ['Practical considerations for planning and delivering software and automation.', 'Repères pour planifier et livrer des projets logiciels et d’automatisation.'],
    render: french => focus[french ? 'fr' : 'en'].map(([title, text]) => `<section><h2>${title}</h2><p>${text}</p></section>`).join('') + `<p><a href="${french ? '/fr' : ''}/cases.html">${french ? 'Découvrir les études de cas' : 'Explore case studies'}</a></p>`,
  },
  {
    route: 'career', title: ['Careers', 'Carrières'],
    description: ['Interested in working with Hive Vault Arc? Get in touch and tell us about the work you’d like to do.', 'Vous souhaitez travailler avec Hive Vault Arc ? Écrivez-nous pour nous parler du travail qui vous intéresse.'],
    render: () => '<p><a href="mailto:contact@hivevaultarc.com">contact@hivevaultarc.com</a></p>',
  },
  {
    route: 'legal', title: ['Legal information', 'Mentions légales'],
    description: ['Publisher and contact information for Hive Vault Arc.', 'Informations sur l’éditeur et coordonnées de Hive Vault Arc.'],
    render: french => `<dl><dt>${french ? 'Éditeur' : 'Publisher'}</dt><dd>Hive Vault Arc, ${french ? 'Tanger, Maroc' : 'Tangier, Morocco'}</dd><dt>${french ? 'Hébergeur' : 'Hosting provider'}</dt><dd>Vercel Inc.</dd><dt>Contact</dt><dd><a href="mailto:contact@hivevaultarc.com">contact@hivevaultarc.com</a><br><a href="tel:+212610014949">+212 610 014 949</a><br><a href="tel:+212610012727">+212 610 012 727</a></dd></dl>`,
  },
  {
    route: 'policy', title: ['Privacy notice', 'Avis de confidentialité'],
    description: ['How to reach Hive Vault Arc about personal information.', 'Comment contacter Hive Vault Arc au sujet de vos données personnelles.'],
    render: french => french
      ? '<p>Le formulaire de contact prépare un brouillon dans votre application de messagerie. Si vous choisissez de l’envoyer, Hive Vault Arc reçoit les informations que vous avez incluses et peut les utiliser pour répondre à votre demande.</p><p>Pour toute question ou demande relative à vos données personnelles, écrivez à <a href="mailto:contact@hivevaultarc.com">contact@hivevaultarc.com</a>.</p>'
      : '<p>The contact form prepares a draft in your email application. If you choose to send it, Hive Vault Arc receives the details you include and can use them to respond to your inquiry.</p><p>For questions or requests about personal information, email <a href="mailto:contact@hivevaultarc.com">contact@hivevaultarc.com</a>.</p>',
  },
  {
    route: 'terms', title: ['Website information', 'Informations sur le site'],
    description: ['About the material published on the Hive Vault Arc website.', 'À propos des contenus publiés sur le site de Hive Vault Arc.'],
    render: french => french
      ? '<p>Les études de cas décrivent des projets et des démonstrations. Les résultats d’un projet dépendent de son périmètre et de son contexte. Pour toute question sur les conditions d’une prestation, <a href="/fr/contacts.html">contactez Hive Vault Arc</a>.</p>'
      : '<p>Case studies describe individual projects and demonstrations. Project results depend on the scope and context. For questions about the terms of a specific engagement, <a href="/contacts.html">contact Hive Vault Arc</a>.</p>',
  },
];

for (const {route, title, description, render} of pages) {
  for (const [index, language] of [en, fr].entries()) {
    const alternate = (index ? '' : '/fr') + '/' + route + '.html';
    const html = shell(language, language.prefix + '/' + route, title[index], description[index], `<h1>${title[index]}</h1><p>${description[index]}</p>${render(Boolean(index))}`, undefined, alternate);
    fs.writeFileSync(path.join(__dirname, '..', 'public', language.prefix.slice(1), route + '.html'), html);
  }
}
