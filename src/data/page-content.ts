// Contenu détaillé des pages : sections et questions fréquentes, en français et en anglais.
// Tiré des réponses de Wesley (24/12/2026). La société et ses entités sont en création : ne rien présenter comme déjà réalisé.
// Chaque chiffre ou règle citée porte sa source, vérifiée le 24/12/2026.
import type { Lang } from '../i18n/utils';

export interface ContentItem { title: string; text: string }
export interface ContentSection {
  id: string;
  title: string;
  intro?: string;
  items?: readonly ContentItem[];
  /** Vraie suite d'étapes : liste numérotée. */
  steps?: boolean;
  source?: { label: string; href: string };
}
export interface PageContent { sections: readonly ContentSection[]; faq: readonly { question: string; answer: string }[] }
export type ContentPage = 'investments' | 'partners' | 'entities' | 'entityAi' | 'entityFondation' | 'about' | 'contact';

const digitalGapSource = 'https://www.wto.org/french/tratop_f/serv_f/benin-report-digital-trade-for-africa-initiative_f.pdf';
const aiStrategySource = 'https://innovation.gouv.bj/actualites/59';
const foundationLawSource = 'https://lanation.bj/actualites/vie-associative-au-benin-le-registre-des-associations-et-fondations-cree';

export const pageContent: Record<ContentPage, Record<Lang, PageContent>> = {
  investments: {
    fr: {
      sections: [
        {
          id: 'sectors',
          title: 'Les secteurs que nous visons',
          intro: 'Nous regardons d’abord les activités que le numérique peut faire grandir, et les projets utiles à la société.',
          items: [
            { title: 'Technologie et IA', text: 'Logiciels, services en ligne, automatisation : tout ce qui simplifie le travail et la vie quotidienne.' },
            { title: 'Musique et événementiel', text: 'Artistes, productions, spectacles et événements qui ont besoin de moyens et d’organisation.' },
            { title: 'Immobilier', text: 'Des projets concrets, pensés pour durer.' },
            { title: 'Commerce et services', text: 'Des activités de proximité ou en ligne, prêtes à mieux s’organiser et à vendre davantage.' },
            { title: 'Projets à utilité sociale', text: 'Des initiatives qui servent l’éducation, l’entraide ou la vie locale.' },
            { title: 'Projets personnels', text: 'Une personne, une idée solide et l’envie d’aller au bout : nous étudions aussi ces projets.' },
          ],
        },
        {
          id: 'stages',
          title: 'À chaque étape d’un projet',
          intro: 'Un projet n’a pas les mêmes besoins le premier jour et cinq ans plus tard. Notre rôle change avec lui.',
          items: [
            { title: 'Idée ou lancement', text: 'Clarifier le projet, fixer les priorités et réunir les premiers moyens.' },
            { title: 'Jeune entreprise', text: 'Structurer l’activité, trouver de nouveaux clients et s’équiper des bons outils.' },
            { title: 'Entreprise établie', text: 'Accueillir un associé, financer un développement ou moderniser l’organisation.' },
          ],
        },
        {
          id: 'support',
          title: 'Ce que nous pouvons apporter',
          items: [
            { title: 'Du capital', text: 'Un financement en échange de parts, ou selon un accord adapté au projet.' },
            { title: 'Un suivi', text: 'Des points réguliers, des conseils et un regard extérieur sur les décisions importantes.' },
            { title: 'Des outils numériques', text: 'Un site, des tâches automatisées ou un assistant, avec l’appui de DMG Noema, notre entité en préparation.' },
          ],
        },
        {
          id: 'process',
          title: 'Comment se passe une demande',
          steps: true,
          items: [
            { title: 'Vous présentez le projet', text: 'Quelques lignes suffisent : l’activité, l’équipe, le besoin et le but à atteindre.' },
            { title: 'Nous étudions', text: 'Nous regardons l’utilité du projet, son modèle économique, ses risques et la motivation de l’équipe.' },
            { title: 'Nous fixons un accord', text: 'Le montant, les parts et le rôle de chacun sont écrits avant tout engagement.' },
            { title: 'Nous avançons ensemble', text: 'Le suivi continue après l’accord, avec des objectifs clairs et des échanges réguliers.' },
          ],
        },
      ],
      faq: [
        { question: 'Qui peut présenter un projet à DMG Corporate ?', answer: 'Une entreprise, un porteur de projet ou un artiste. Le projet peut être au stade de l’idée, déjà lancé ou bien établi.' },
        { question: 'Quel montant DMG Corporate peut-elle investir ?', answer: 'Le montant dépend du projet, de son besoin réel et de son niveau de risque. Il est fixé pendant l’étude, puis inscrit dans l’accord.' },
        { question: 'DMG Corporate prend-elle toujours des parts ?', answer: 'Une prise de participation est possible, comme un partenariat ou un accompagnement. La forme est choisie avec le porteur du projet.' },
        { question: 'Cette page est-elle une offre de placement ?', answer: 'Cette page présente notre activité à titre d’information. Elle ne constitue ni une offre de placement, ni un conseil en investissement.' },
      ],
    },
    en: {
      sections: [
        {
          id: 'sectors',
          title: 'The sectors we target',
          intro: 'We look first at activities that digital tools can help grow, and at projects that are useful to society.',
          items: [
            { title: 'Technology and AI', text: 'Software, online services, automation: anything that makes work and daily life simpler.' },
            { title: 'Music and events', text: 'Artists, productions, shows and events that need resources and organisation.' },
            { title: 'Real estate', text: 'Concrete projects, designed to last.' },
            { title: 'Retail and services', text: 'Local or online businesses ready to organise better and sell more.' },
            { title: 'Projects with social value', text: 'Initiatives that serve education, mutual aid or local life.' },
            { title: 'Personal projects', text: 'One person, a solid idea and the will to see it through: we study these projects too.' },
          ],
        },
        {
          id: 'stages',
          title: 'At every stage of a project',
          intro: 'A project does not have the same needs on day one and five years later. Our role changes with it.',
          items: [
            { title: 'Idea or launch', text: 'Clarify the project, set priorities and gather the first resources.' },
            { title: 'Young company', text: 'Structure the business, find new customers and adopt the right tools.' },
            { title: 'Established company', text: 'Welcome a new shareholder, fund growth or modernise the organisation.' },
          ],
        },
        {
          id: 'support',
          title: 'What we can bring',
          items: [
            { title: 'Capital', text: 'Funding in exchange for shares, or under an agreement suited to the project.' },
            { title: 'Follow-up', text: 'Regular reviews, advice and an outside view on important decisions.' },
            { title: 'Digital tools', text: 'A website, automated tasks or an assistant, with the support of DMG Noema, our entity in preparation.' },
          ],
        },
        {
          id: 'process',
          title: 'How a request works',
          steps: true,
          items: [
            { title: 'You present the project', text: 'A few lines are enough: the business, the team, the need and the goal.' },
            { title: 'We study it', text: 'We look at how useful the project is, its business model, its risks and the team’s motivation.' },
            { title: 'We set an agreement', text: 'The amount, the shares and each person’s role are written down before any commitment.' },
            { title: 'We move forward together', text: 'Follow-up continues after the agreement, with clear goals and regular discussions.' },
          ],
        },
      ],
      faq: [
        { question: 'Who can present a project to DMG Corporate?', answer: 'A company, a project leader or an artist. The project can be an idea, recently launched or well established.' },
        { question: 'How much can DMG Corporate invest?', answer: 'The amount depends on the project, its real needs and its level of risk. It is set during the study, then written into the agreement.' },
        { question: 'Does DMG Corporate always take shares?', answer: 'Taking a stake is one option, as are a partnership or support. The form is chosen with the project leader.' },
        { question: 'Is this page an investment offer?', answer: 'This page presents our activity for information. It is neither an investment offer nor investment advice.' },
      ],
    },
  },

  partners: {
    fr: {
      sections: [
        {
          id: 'who',
          title: 'Avec qui nous voulons avancer',
          intro: 'Un bon partenariat réunit des forces différentes autour d’un même but. Nous nous adressons à quatre types de partenaires.',
          items: [
            { title: 'Entreprises', text: 'Pour lancer une activité commune, moderniser un service ou ouvrir un nouveau marché.' },
            { title: 'Investisseurs', text: 'Pour étudier un projet à plusieurs et partager l’effort, chacun avec un rôle défini par écrit.' },
            { title: 'Artistes et acteurs de l’événementiel', text: 'Pour préparer une production, un spectacle ou un événement avec une organisation solide.' },
            { title: 'Écoles et associations', text: 'Pour construire les actions de DMG Fondation avec ceux qui connaissent le terrain.' },
          ],
        },
        {
          id: 'forms',
          title: 'Trois façons de s’associer',
          items: [
            { title: 'Un projet commun', text: 'Chacun apporte des moyens ou des compétences pour un résultat précis, avec un début et une fin.' },
            { title: 'Une prise de participation', text: 'Nous devenons associés et suivons l’entreprise dans la durée.' },
            { title: 'Un partenariat technique', text: 'Nous apportons des outils numériques et de l’automatisation, avec l’appui de DMG Noema.' },
          ],
        },
        {
          id: 'process',
          title: 'Les étapes d’un partenariat',
          steps: true,
          items: [
            { title: 'Un premier échange', text: 'Vous nous dites qui vous êtes, ce que vous cherchez et ce que vous pouvez apporter.' },
            { title: 'Un objectif partagé', text: 'Nous vérifions que nos intérêts vont dans le même sens et nous définissons un résultat mesurable.' },
            { title: 'Un accord écrit', text: 'Les apports, les responsabilités, la durée et le partage des résultats sont fixés noir sur blanc.' },
            { title: 'Un suivi régulier', text: 'Nous faisons le point ensemble, nous corrigeons ce qui doit l’être et nous préparons la suite.' },
          ],
        },
      ],
      faq: [
        { question: 'Comment devenir partenaire de DMG Corporate ?', answer: 'Écrivez-nous sur WhatsApp depuis la page Contact. Présentez votre activité, votre idée de partenariat et le résultat que vous attendez.' },
        { question: 'Faut-il être installé au Bénin ?', answer: 'Notre adresse est à Cotonou, au Bénin. Un partenaire installé dans un autre pays peut aussi nous présenter son projet.' },
        { question: 'Quelle est la différence entre un partenariat et une participation ?', answer: 'Un partenariat est un accord pour travailler ensemble. Une participation signifie que DMG Corporate détient une part du capital de l’entreprise.' },
        { question: 'Les partenaires apparaissent-ils sur le site ?', answer: 'Oui, avec leur accord : leur nom, leur logo et un lien vers leur site sont affichés sur cette page.' },
      ],
    },
    en: {
      sections: [
        {
          id: 'who',
          title: 'Who we want to work with',
          intro: 'A good partnership brings different strengths together around one goal. We are looking for four types of partners.',
          items: [
            { title: 'Companies', text: 'To launch a joint activity, modernise a service or enter a new market.' },
            { title: 'Investors', text: 'To study a project together and share the effort, each with a role defined in writing.' },
            { title: 'Artists and event professionals', text: 'To prepare a production, a show or an event with solid organisation.' },
            { title: 'Schools and associations', text: 'To build the initiatives of DMG Fondation with people who know the field.' },
          ],
        },
        {
          id: 'forms',
          title: 'Three ways to join forces',
          items: [
            { title: 'A joint project', text: 'Each side brings resources or skills for a specific result, with a start and an end.' },
            { title: 'A stake', text: 'We become shareholders and follow the company over time.' },
            { title: 'A technical partnership', text: 'We bring digital tools and automation, with the support of DMG Noema.' },
          ],
        },
        {
          id: 'process',
          title: 'The steps of a partnership',
          steps: true,
          items: [
            { title: 'A first discussion', text: 'You tell us who you are, what you are looking for and what you can bring.' },
            { title: 'A shared goal', text: 'We check that our interests point the same way and define a measurable result.' },
            { title: 'A written agreement', text: 'Contributions, responsibilities, duration and the sharing of results are set out in black and white.' },
            { title: 'Regular follow-up', text: 'We review progress together, correct what needs correcting and prepare what comes next.' },
          ],
        },
      ],
      faq: [
        { question: 'How do I become a partner of DMG Corporate?', answer: 'Write to us on WhatsApp from the Contact page. Present your business, your partnership idea and the result you expect.' },
        { question: 'Do I need to be based in Benin?', answer: 'Our address is in Cotonou, Benin. A partner based in another country can also present a project to us.' },
        { question: 'What is the difference between a partnership and a stake?', answer: 'A partnership is an agreement to work together. A stake means that DMG Corporate owns part of the company’s capital.' },
        { question: 'Are partners shown on the website?', answer: 'Yes, with their consent: their name, logo and a link to their website appear on this page.' },
      ],
    },
  },

  entityAi: {
    fr: {
      sections: [
        {
          id: 'tasks',
          title: 'Des tâches concrètes, automatisées',
          intro: 'DMG Noema est d’abord conçue pour notre propre organisation. Nous voulons l’utiliser chaque jour, puis la mettre au service d’autres entreprises.',
          items: [
            { title: 'Administration', text: 'Préparer les documents, classer les dossiers, suivre les factures et les relances, rédiger les rapports.' },
            { title: 'Marketing', text: 'Proposer une stratégie, préparer un calendrier de publications et rédiger les premiers textes.' },
            { title: 'Vidéo', text: 'Monter des images, ajouter des sous-titres et décliner une vidéo en plusieurs formats.' },
            { title: 'Sites internet', text: 'Créer une première version, mettre les pages à jour et contrôler leur qualité.' },
          ],
        },
        {
          id: 'control',
          title: 'L’humain décide',
          intro: 'DMG Noema prépare, propose et exécute. Une personne garde la main sur ce qui compte.',
          items: [
            { title: 'Des choix validés', text: 'Les décisions importantes sont soumises à une personne avant d’être appliquées.' },
            { title: 'Un cadre clair', text: 'L’entreprise fixe ce que l’assistant peut faire, et ce qui demande un accord.' },
            { title: 'Un travail vérifiable', text: 'Les actions doivent pouvoir être relues, corrigées et expliquées.' },
          ],
        },
        {
          id: 'context',
          title: 'Un projet dans l’élan du Bénin',
          intro: 'Le Bénin a adopté sa Stratégie nationale d’intelligence artificielle et des mégadonnées 2023-2027 en Conseil des ministres, le 18 janvier 2023. DMG Noema veut rendre ces technologies utiles à l’échelle d’une entreprise, avec des outils simples.',
          source: { label: 'Source : ministère chargé du numérique du Bénin', href: aiStrategySource },
        },
      ],
      faq: [
        { question: 'Qu’est-ce que DMG Noema ?', answer: 'DMG Noema est le projet de DMG Corporate dans l’intelligence artificielle et l’automatisation. C’est aussi le nom prévu pour son assistant. Ce nom est provisoire.' },
        { question: 'DMG Noema est-elle déjà disponible ?', answer: 'DMG Noema est en préparation. Les premières étapes seront annoncées dans nos actualités.' },
        { question: 'Quelles tâches une entreprise peut-elle automatiser ?', answer: 'Les plus simples à automatiser sont celles qui reviennent souvent et suivent des règles claires : factures, relances, saisie, rapports, réponses aux questions courantes.' },
        { question: 'L’IA prend-elle les décisions à la place de l’entreprise ?', answer: 'L’assistant prépare et exécute. Les décisions importantes restent validées par une personne.' },
      ],
    },
    en: {
      sections: [
        {
          id: 'tasks',
          title: 'Concrete tasks, automated',
          intro: 'DMG Noema is designed first for our own organisation. We want to use it every day, then put it to work for other companies.',
          items: [
            { title: 'Administration', text: 'Prepare documents, file records, track invoices and reminders, write reports.' },
            { title: 'Marketing', text: 'Suggest a strategy, prepare a publishing calendar and write first drafts.' },
            { title: 'Video', text: 'Edit footage, add subtitles and adapt one video to several formats.' },
            { title: 'Websites', text: 'Create a first version, update pages and check their quality.' },
          ],
        },
        {
          id: 'control',
          title: 'People decide',
          intro: 'DMG Noema prepares, suggests and carries out. A person stays in control of what matters.',
          items: [
            { title: 'Approved choices', text: 'Important decisions are submitted to a person before they are applied.' },
            { title: 'A clear framework', text: 'The company sets what the assistant can do, and what needs approval.' },
            { title: 'Work you can check', text: 'Actions must be open to review, correction and explanation.' },
          ],
        },
        {
          id: 'context',
          title: 'A project in step with Benin',
          intro: 'Benin’s Council of Ministers adopted the National Artificial Intelligence and Big Data Strategy 2023-2027 on 18 January 2023. DMG Noema wants to make these technologies useful at company level, with simple tools.',
          source: { label: 'Source: Benin’s ministry in charge of digital affairs (in French)', href: aiStrategySource },
        },
      ],
      faq: [
        { question: 'What is DMG Noema?', answer: 'DMG Noema is DMG Corporate’s project in artificial intelligence and automation. It is also the planned name of its assistant. The name is provisional.' },
        { question: 'Is DMG Noema available yet?', answer: 'DMG Noema is in preparation. The first milestones will be announced in our news.' },
        { question: 'Which tasks can a company automate?', answer: 'The easiest tasks to automate come up often and follow clear rules: invoices, reminders, data entry, reports, answers to common questions.' },
        { question: 'Does AI make decisions for the company?', answer: 'The assistant prepares and carries out. Important decisions are still approved by a person.' },
      ],
    },
  },

  entityFondation: {
    fr: {
      sections: [
        {
          id: 'public',
          title: 'Pour qui nous voulons agir',
          items: [
            { title: 'Étudiants et jeunes', text: 'Ceux qui poursuivent leurs études, cherchent leur voie ou préparent un premier emploi.' },
            { title: 'Femmes et jeunes filles', text: 'Pour un meilleur accès aux études, au numérique et à une activité.' },
          ],
        },
        {
          id: 'why',
          title: 'Pourquoi le numérique',
          intro: 'Au Bénin, 41 % des hommes et 22 % des femmes avaient accès à Internet, selon une enquête Gallup de 2023 citée par la Banque mondiale et l’Organisation mondiale du commerce. Réduire cet écart, c’est ouvrir l’accès à des cours, à des métiers et à des revenus. C’est pourquoi la formation au numérique est au cœur du projet.',
          source: { label: 'Source : Banque mondiale et OMC, « Le commerce numérique en Afrique », Bénin (PDF)', href: digitalGapSource },
        },
        {
          id: 'steps',
          title: 'Les étapes du projet',
          intro: 'Au Bénin, une fondation acquiert la personnalité juridique avec le récépissé de sa déclaration au Registre des associations et fondations. Cette étape guide notre calendrier.',
          steps: true,
          items: [
            { title: 'Écouter', text: 'Rencontrer des jeunes, des écoles et des associations pour choisir les premières actions.' },
            { title: 'Créer', text: 'Rédiger les statuts, réunir les moyens de départ et déclarer la fondation.' },
            { title: 'Agir', text: 'Commencer par des actions simples, mesurer leurs effets, puis les étendre.' },
          ],
          source: { label: 'Source : La Nation, loi promulguée le 22 juillet 2025', href: foundationLawSource },
        },
      ],
      faq: [
        { question: 'DMG Fondation existe-t-elle déjà ?', answer: 'DMG Fondation est un projet en préparation, porté par DMG Corporate. Ses premières actions seront annoncées dans nos actualités.' },
        { question: 'Quelles actions sont prévues ?', answer: 'Trois actions sont prévues : le soutien scolaire et le mentorat, la formation au numérique, et la solidarité locale.' },
        { question: 'Une école ou une association peut-elle participer ?', answer: 'Oui. Une école, une association ou un bénévole peut nous écrire dès maintenant depuis la page Contact pour préparer une action.' },
      ],
    },
    en: {
      sections: [
        {
          id: 'public',
          title: 'Who we want to support',
          items: [
            { title: 'Students and young people', text: 'Those who are studying, finding their path or preparing for a first job.' },
            { title: 'Women and girls', text: 'For better access to education, digital tools and an income.' },
          ],
        },
        {
          id: 'why',
          title: 'Why digital skills',
          intro: 'In Benin, 41% of men and 22% of women had access to the Internet, according to a 2023 Gallup survey cited by the World Bank and the World Trade Organization. Closing this gap opens the way to courses, jobs and income. That is why digital training is at the heart of the project.',
          source: { label: 'Source: World Bank and WTO, digital trade in Africa, Benin report (PDF, in French)', href: digitalGapSource },
        },
        {
          id: 'steps',
          title: 'The steps of the project',
          intro: 'In Benin, a foundation gains legal personality with the receipt of its declaration to the Register of associations and foundations. This step guides our schedule.',
          steps: true,
          items: [
            { title: 'Listen', text: 'Meet young people, schools and associations to choose the first initiatives.' },
            { title: 'Create', text: 'Write the statutes, gather the starting resources and declare the foundation.' },
            { title: 'Act', text: 'Start with simple initiatives, measure their effects, then extend them.' },
          ],
          source: { label: 'Source: La Nation, law promulgated on 22 July 2025 (in French)', href: foundationLawSource },
        },
      ],
      faq: [
        { question: 'Does DMG Fondation exist yet?', answer: 'DMG Fondation is a project in preparation, led by DMG Corporate. Its first initiatives will be announced in our news.' },
        { question: 'Which initiatives are planned?', answer: 'Three initiatives are planned: tutoring and mentoring, digital training, and local solidarity.' },
        { question: 'Can a school or an association take part?', answer: 'Yes. A school, an association or a volunteer can write to us now from the Contact page to prepare an initiative.' },
      ],
    },
  },

  entities: {
    fr: {
      sections: [
        {
          id: 'together',
          title: 'Un groupe, des rôles clairs',
          intro: 'DMG Corporate oriente l’ensemble. Chaque entité garde son métier et profite de ce que les autres savent faire.',
          items: [
            { title: 'DMG Corporate investit', text: 'Elle choisit les projets, réunit les moyens et suit les participations.' },
            { title: 'DMG Noema outille', text: 'Elle prépare les outils d’intelligence artificielle et d’automatisation du groupe et de ses partenaires.' },
            { title: 'DMG Fondation transmet', text: 'Elle prépare des actions pour les étudiants, les jeunes, les femmes et les jeunes filles.' },
          ],
        },
        {
          id: 'identity',
          title: 'Un même symbole',
          intro: 'Chaque entité porte le losange du groupe, traversé par une ligne de lumière. Seule la teinte de cette lumière change : on reconnaît la famille, puis le métier.',
        },
      ],
      faq: [],
    },
    en: {
      sections: [
        {
          id: 'together',
          title: 'One group, clear roles',
          intro: 'DMG Corporate sets the direction. Each entity keeps its own field and benefits from what the others do well.',
          items: [
            { title: 'DMG Corporate invests', text: 'It chooses projects, gathers resources and follows its stakes.' },
            { title: 'DMG Noema equips', text: 'It is preparing artificial intelligence and automation tools for the group and its partners.' },
            { title: 'DMG Fondation passes on', text: 'It is preparing initiatives for students, young people, women and girls.' },
          ],
        },
        {
          id: 'identity',
          title: 'One symbol',
          intro: 'Each entity carries the group’s diamond, crossed by a line of light. Only the tint of that light changes: you recognise the family, then the field.',
        },
      ],
      faq: [],
    },
  },

  about: {
    fr: {
      sections: [
        {
          id: 'principles',
          title: 'Notre façon de travailler',
          intro: 'Nous construisons le groupe étape par étape, avec des règles simples.',
          items: [
            { title: 'De la discipline', text: 'Chaque dépense et chaque engagement sont étudiés, écrits et suivis.' },
            { title: 'Du temps', text: 'Nous cherchons des projets qui durent, plutôt que des gains rapides.' },
            { title: 'De la proximité', text: 'Nous restons aux côtés des porteurs de projets après la signature.' },
            { title: 'De l’utilité', text: 'Un bon projet sert ses clients, son équipe et son entourage.' },
          ],
        },
      ],
      faq: [
        { question: 'Que fait DMG Corporate ?', answer: 'DMG Corporate est une société d’investissement en cours de création. Elle investit dans des projets et des entreprises, noue des partenariats et développe deux entités : DMG Noema et DMG Fondation.' },
        { question: 'Où se trouve DMG Corporate ?', answer: 'DMG Corporate est à Cotonou, au Bénin, dans le quartier Houéyiho.' },
        { question: 'Qui a fondé DMG Corporate ?', answer: 'DMG Corporate est fondée par Wesley Domingo, entrepreneur au parcours tourné vers le développement et la technologie.' },
        { question: 'Que signifie DMG ?', answer: 'DMG vient d’un nom de famille. Il se lit aussi « Digital Matrix Guild », l’idée d’un réseau d’entités et de partenaires.' },
      ],
    },
    en: {
      sections: [
        {
          id: 'principles',
          title: 'How we work',
          intro: 'We are building the group step by step, with simple rules.',
          items: [
            { title: 'Discipline', text: 'Every expense and every commitment is studied, written down and tracked.' },
            { title: 'Time', text: 'We look for projects that last rather than quick gains.' },
            { title: 'Closeness', text: 'We stay alongside project leaders after the agreement is signed.' },
            { title: 'Usefulness', text: 'A good project serves its customers, its team and its community.' },
          ],
        },
      ],
      faq: [
        { question: 'What does DMG Corporate do?', answer: 'DMG Corporate is an investment company being created. It invests in projects and companies, forms partnerships and is developing two entities: DMG Noema and DMG Fondation.' },
        { question: 'Where is DMG Corporate based?', answer: 'DMG Corporate is in Cotonou, Benin, in the Houéyiho district.' },
        { question: 'Who founded DMG Corporate?', answer: 'DMG Corporate is founded by Wesley Domingo, an entrepreneur with a background in development and technology.' },
        { question: 'What does DMG stand for?', answer: 'DMG comes from a family name. It also reads as “Digital Matrix Guild”, the idea of a network of entities and partners.' },
      ],
    },
  },

  contact: {
    fr: {
      sections: [
        {
          id: 'prepare',
          title: 'Bien préparer votre message',
          intro: 'Quelques informations claires nous aident à vous répondre utilement.',
          items: [
            { title: 'Pour un projet', text: 'Votre activité, l’étape où vous en êtes, votre besoin et le but que vous visez.' },
            { title: 'Pour un partenariat', text: 'Votre organisation, votre idée et ce que chacun pourrait apporter.' },
            { title: 'Pour la Fondation', text: 'Votre école, votre association ou l’aide que vous aimeriez donner.' },
          ],
        },
      ],
      faq: [
        { question: 'Comment joindre DMG Corporate ?', answer: 'Le plus simple est de nous écrire sur WhatsApp, au +229 01 54 69 73 74.' },
        { question: 'Quelles informations ne pas envoyer ?', answer: 'Gardez pour vous vos mots de passe, vos codes et vos numéros de carte. Un premier message n’en a jamais besoin.' },
      ],
    },
    en: {
      sections: [
        {
          id: 'prepare',
          title: 'Preparing your message',
          intro: 'A few clear details help us give you a useful answer.',
          items: [
            { title: 'For a project', text: 'Your business, the stage you have reached, your need and your goal.' },
            { title: 'For a partnership', text: 'Your organisation, your idea and what each side could bring.' },
            { title: 'For the foundation', text: 'Your school, your association or the help you would like to give.' },
          ],
        },
      ],
      faq: [
        { question: 'How can I reach DMG Corporate?', answer: 'The easiest way is to write to us on WhatsApp at +229 01 54 69 73 74.' },
        { question: 'What should I not send?', answer: 'Keep your passwords, codes and card numbers to yourself. A first message never needs them.' },
      ],
    },
  },
};
