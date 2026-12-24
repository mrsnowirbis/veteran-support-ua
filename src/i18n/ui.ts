import type { Locale, RouteKey } from './config'

/**
 * Shared interface strings for header, footer, navigation and layout metadata.
 * Page copy stays in the pages/content, not here. Ukrainian strings are the existing ones, unchanged.
 */
export interface UiStrings {
  siteTitle: string
  siteDescription: string
  skipLink: string
  menu: string
  mainNavLabel: string
  logoLabel: string
  /** Organization name, shown in the header/footer brand. `\n` marks the optional line break. */
  orgName: [string, string]
  /** Labels for routes shown in navigation and footer. */
  routes: Record<RouteKey, string>
  navKeys: RouteKey[]
  footerMore: RouteKey[]
  footerHelp: RouteKey[]
  getHelpCta: string
  footer: {
    tagline: [string, string]
    draftTag: string
    sectionsLabel: string
    moreHeading: string
    helpLabel: string
    helpHeading: string
    contactsNote: [string, string]
    closing: string
  }
  language: {
    label: string
    names: Record<Locale, string>
    /** Marks a link that leads to a Ukrainian page from an English page. */
    ukrainianMark: string
    ukrainianHint: string
  }
}

const uk: UiStrings = {
  siteTitle: 'Підтримка ветеранів',
  siteDescription: 'Волонтерський проєкт допомоги пораненим ветеранам та їхнім близьким.',
  skipLink: 'Перейти до основного вмісту',
  menu: 'Меню',
  mainNavLabel: 'Головна навігація',
  logoLabel: 'ГО «Всеукраїнська асоціація психологів травмафокусованої практики» — головна',
  orgName: ['ГО «Всеукраїнська асоціація', 'психологів травмафокусованої практики»'],
  routes: {
    home: 'Головна',
    about: 'Про нас',
    recovery: 'Відновлення',
    stories: 'Історії',
    films: 'Кінотерапія',
    education: 'Освіта',
    events: 'Події',
    volunteer: 'Волонтерство',
    contact: 'Контакти',
    help: 'Отримати допомогу',
    support: 'Як допомогти',
    statut: 'Статут',
    privacy: 'Політика конфіденційності',
    personalData: 'Обробка персональних даних',
  },
  navKeys: ['home', 'about', 'recovery', 'stories', 'events', 'films', 'education', 'volunteer', 'contact'],
  footerMore: ['about', 'recovery', 'stories', 'films', 'education', 'events'],
  footerHelp: ['help', 'volunteer', 'support', 'contact'],
  getHelpCta: 'Отримати допомогу',
  footer: {
    tagline: ['Підтримка, повага та простір', 'для власного шляху відновлення.'],
    draftTag: 'Попередня версія сайту',
    sectionsLabel: 'Розділи сайту',
    moreHeading: 'Дізнатися більше',
    helpLabel: 'Допомога та участь',
    helpHeading: 'Бути поруч',
    contactsNote: ['Контакти уточнюються.', 'Звернення ще не приймаються.'],
    closing: 'З повагою до кожного та кожної.',
  },
  language: {
    label: 'Мова сайту',
    names: { uk: 'Українська', en: 'English' },
    ukrainianMark: 'UK',
    ukrainianHint: '',
  },
}

const en: UiStrings = {
  siteTitle: 'Veteran Support',
  siteDescription: 'A volunteer project supporting wounded veterans and their families.',
  skipLink: 'Skip to main content',
  menu: 'Menu',
  mainNavLabel: 'Main navigation',
  logoLabel: 'NGO “All-Ukrainian Association of Trauma-Focused Practice Psychologists” — home',
  orgName: ['NGO “All-Ukrainian Association', 'of Trauma-Focused Practice Psychologists”'],
  routes: {
    home: 'Home',
    about: 'About us',
    recovery: 'Recovery',
    stories: 'Stories',
    films: 'Film therapy',
    education: 'Education',
    events: 'Events',
    volunteer: 'Volunteering',
    contact: 'Contact',
    help: 'Get help',
    support: 'How to help',
    statut: 'Charter',
    privacy: 'Privacy policy',
    personalData: 'Personal data processing',
  },
  navKeys: ['home', 'about', 'recovery', 'stories', 'events', 'films', 'education', 'volunteer', 'contact'],
  footerMore: ['about', 'recovery', 'stories', 'films', 'education', 'events'],
  footerHelp: ['help', 'volunteer', 'support', 'contact'],
  getHelpCta: 'Get help',
  footer: {
    tagline: ['Support, respect and room', 'for your own path to recovery.'],
    draftTag: 'Preview version',
    sectionsLabel: 'Site sections',
    moreHeading: 'Learn more',
    helpLabel: 'Help and involvement',
    helpHeading: 'Be there',
    contactsNote: ['Contact details are being finalised.', 'We are not accepting requests yet.'],
    closing: 'With respect for every person.',
  },
  language: {
    label: 'Site language',
    names: { uk: 'Українська', en: 'English' },
    ukrainianMark: 'UK',
    ukrainianHint: 'in Ukrainian',
  },
}

export const ui: Record<Locale, UiStrings> = { uk, en }
