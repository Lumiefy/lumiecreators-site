// Creators brands can choose from. Only add someone who is 18 or over and has agreed to be shown here.
// Never put their email, phone or address in this file: it's on the public website.
// id: lowercase with dashes. photo: a file in public/creators, such as 'mia.webp' (portrait, 4:5). Leave it out to show their first initial.
// short: the line under the name on the card. covers and styles: use the choices in lib/options.js.
// Optional: handle (Instagram name without @), followers (a number), work ([{ label, url }]), brands (names they've worked with).
// Example:
// { id: 'first-name', name: 'First name', suburb: 'Carlton', photo: 'first-name.webp', short: 'Cafes and desserts', about: 'One or two sentences.',
//   covers: ['Food and drink'], styles: ['Cinematic'], handle: 'theirhandle', followers: 4200, work: [{ label: 'Ramen reel', url: 'https://www.instagram.com/reel/...' }], brands: [] }
export const creators = [];

// Shown only while the list above is empty. As soon as there's one real creator, these disappear.
const example = (n, short, covers, style, suburb, followers) => ({
  id: 'example-' + n, sample: true, name: 'Creator name', suburb, followers, short, covers, styles: [style],
  about: 'A short introduction goes here: who they are, what they love to film and the places they visit.',
  details: [['Instagram', '@username'], ['Work', 'Links to their best videos']]
});
export const examples = [
  example(1, 'Cafes and desserts', ['Food and drink'], 'Cinematic', 'Carlton', 4200),
  example(2, 'Restaurants and bars', ['Food and drink', 'Events'], 'Honest reviews', 'Fitzroy', 12500),
  example(3, 'Shopping and style', ['Shopping and fashion'], 'Polished photos', 'South Yarra', 28000),
  example(4, 'Weekends away', ['Travel and stays'], 'Storytelling', 'Brunswick', 8600),
  example(5, 'Cheap eats', ['Food and drink'], 'Funny', 'Footscray', 3100),
  example(6, 'Events and launches', ['Events'], 'Fast guides', 'Docklands', 17000),
  example(7, 'Markets and local shops', ['Shopping and fashion', 'Food and drink'], 'Storytelling', 'Richmond', 2400),
  example(8, 'Hotels and day trips', ['Travel and stays'], 'Cinematic', 'St Kilda', 41000)
];
