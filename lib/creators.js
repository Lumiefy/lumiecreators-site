// Example profiles, shown until the first real creator is ticked "show" in Supabase.
// Never put real creators in this file: the code is public. They go in Supabase > Table Editor > creators.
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
