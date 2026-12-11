const TITLE = /^(Mrs?|Ms|Miss|Dr)\.?\s+/i;
const AVATAR_COLORS = ['#0F6B5C', '#2F5BD3', '#B2452D', '#7A4FB8', '#A16A00', '#1F7A99'];

// "Mrs. Dennis Schulist" -> "Dennis Schulist"
export const plainName = (name) => name.replace(TITLE, '');

export const initials = (name) =>
  plainName(name).split(/\s+/).slice(0, 2).map((w) => w.charAt(0)).join('').toUpperCase();

export const avatarColor = (id) => AVATAR_COLORS[id % AVATAR_COLORS.length];

// Groups users under the first letter of their name (title ignored), A to Z.
export function groupByLetter(users) {
  const sorted = [...users].sort((a, b) => plainName(a.name).localeCompare(plainName(b.name)));
  const groups = new Map();
  for (const u of sorted) {
    const letter = plainName(u.name).charAt(0).toUpperCase();
    if (!groups.has(letter)) groups.set(letter, []);
    groups.get(letter).push(u);
  }
  return [...groups];
}
