// The choices in the forms. The server only accepts these values.
export const CATEGORIES = ['Food and drink', 'Shopping and fashion', 'Travel and stays', 'Events'];
export const AUDIENCES = ['Anyone', 'Students', 'Young professionals', 'Couples', 'Families', 'Visitors'];
export const GOALS = ['Fill tables or get visits', 'Launch or event buzz', 'Content we can reuse', 'Grow our following'];
export const BUDGETS = ['Hosted, no fee', 'Under $300 per creator', '$300 to $600 per creator', 'Over $600 per creator', 'Not sure yet'];
export const STYLES = ['Cinematic', 'Honest reviews', 'Funny', 'Storytelling', 'Polished photos', 'Fast guides'];
// Messages a day with Ask Lumie, for each person: approved brands, brands waiting for approval, creators and people who aren't logged in.
// allCreators and allNew are shared by everyone in that group (allNew: new brands and people who aren't logged in), so the AI credit can't run out in a day.
export const LIMITS = { brand: 40, newBrand: 20, creator: 20, guest: 12, allCreators: 200, allNew: 200 };
