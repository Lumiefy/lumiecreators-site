// Details you can change without touching the rest of the site.
export const site = {
  name: 'LumieCreators',
  url: 'https://www.lumiecreators.com',
  email: 'hello@lumiecreators.com',
  instagram: 'https://www.instagram.com/lumiecreators/',

  // The legal owner shown on the privacy page, such as the partnership's name as it appears on ABN Lookup.
  legalName: 'I.J Budiana & Z Wenas',
  abn: '57 378 091 962',

  // false keeps the site out of Google while you test. Change to true on launch day.
  live: false,

  // true: creators log in to apply for campaigns, and brands log in to see every creator.
  // Only turn this on once login emails arrive. See SETUP-LOGIN.md.
  login: process.env.NEXT_PUBLIC_LOGIN_TEST === 'yes' || false,
  // How many creators people see before they log in.
  preview: 4
};
