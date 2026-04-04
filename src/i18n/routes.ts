export type Locale = 'bg' | 'de' | 'en';

export type PageId =
  // Top-level
  | 'home'
  | 'services'
  | 'portfolio'
  | 'construction'
  | 'contact'
  // Home submenu
  | 'about'
  | 'team'
  | 'references'
  | 'gallery'
  // Services submenu
  | 'renovation'
  | 'turnkey'
  | 'assessment'
  // Projects submenu
  | 'shawl-house'
  | 'current-projects'
  // Construction submenu
  | 'construction-engineering'
  | 'geb2d'
  | 'downloads'
  // Contact submenu
  | 'career'
  | 'partners';

/**
 * Single source of truth for all URL slugs.
 * Preserves original Joomla slugs for SEO continuity.
 */
export const routes: Record<PageId, Record<Locale, string>> = {
  // Top-level
  home:                    { bg: '',                            de: '',                              en: '' },
  services:                { bg: 'consult',                    de: 'beratung',                      en: 'services' },
  portfolio:               { bg: 'portfolio',                  de: 'portfolio-de',                  en: 'portfolio-en' },
  construction:            { bg: 'ustoichivo-razvitie',        de: 'nachhaltige-entwicklung',        en: 'sustainable-development' },
  contact:                 { bg: 'kontakt-bg',                 de: 'kontakt-de',                    en: 'contact' },
  // Home submenu
  about:                   { bg: 'za-drujestvoto',             de: 'ueber-uns',                     en: 'about-us' },
  team:                    { bg: 'ekip',                       de: 'mitarbeiter',                   en: 'team' },
  references:              { bg: 'referencii',                 de: 'referenzen',                    en: 'references' },
  gallery:                 { bg: 'gallery',                    de: 'bildgalerie',                   en: 'gallery' },
  // Services submenu
  renovation:              { bg: 'sanirane',                   de: 'sanierung',                     en: 'redevelopment' },
  turnkey:                 { bg: 'stroitelstvo-do-kliuch',     de: 'schluesselfertiges-bauen',       en: 'turnkey-building' },
  assessment:              { bg: 'ocenka',                     de: 'gutachten',                     en: 'technical-report' },
  // Projects submenu
  'shawl-house':           { bg: 'shawl-house-bg',             de: 'shawl-house-de',                en: 'shawl-house' },
  'current-projects':      { bg: 'aktualni-proekti',           de: 'aktuelle-projekte',             en: 'current-projects' },
  // Construction submenu
  'construction-engineering': { bg: 'stroitelno-injenerstvo',  de: 'ingenieurbau',                  en: 'civil-engineering' },
  geb2d:                   { bg: 'geb-fem-bg',                 de: 'geb-fem-de',                    en: 'geb2d-en' },
  downloads:               { bg: 'downloads',                  de: 'downloads-de',                  en: 'downloads-en' },
  // Contact submenu
  career:                  { bg: 'kariera',                    de: 'karriere',                      en: 'career' },
  partners:                { bg: 'partners',                   de: 'partner',                       en: 'partners' },
};

/** Hierarchical nav structure used by the Header for dropdown menus */
export type NavItem = {
  id: PageId;
  /** Override the nav label (e.g. show "Проекти" for the portfolio page) */
  labelKey?: string;
  children?: PageId[];
  /** If true, the parent page itself appears as the first item in the dropdown */
  showParentInDropdown?: boolean;
};

export const mainNav: NavItem[] = [
  { id: 'home',         labelKey: 'nav.mainHome',         children: ['about', 'team', 'references', 'gallery'] },
  { id: 'services',     labelKey: 'nav.mainServices',        children: ['renovation', 'turnkey', 'assessment'],              showParentInDropdown: true },
  { id: 'portfolio',    labelKey: 'nav.mainProjects',      children: ['shawl-house', 'current-projects'],                  showParentInDropdown: true },
  { id: 'construction', labelKey: 'nav.mainConstruction',  children: ['construction-engineering', 'geb2d', 'downloads'],   showParentInDropdown: true },
  { id: 'contact',      labelKey: 'nav.mainContact',       children: ['career', 'partners'],                                   showParentInDropdown: true },
];

/** Flat list of all page IDs in order (for footer, sitemap etc.) */
export const allPages: PageId[] = [
  'home', 'about', 'team', 'references', 'gallery',
  'services', 'renovation', 'turnkey', 'assessment',
  'portfolio', 'shawl-house', 'current-projects',
  'construction', 'construction-engineering', 'geb2d', 'downloads',
  'contact', 'career', 'partners',
];
