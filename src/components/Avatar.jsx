import { avatarColor, initials } from '../utils/person.js';

export default function Avatar({ user, size = 'md' }) {
  return (
    <span className={`avatar avatar-${size}`} style={{ background: avatarColor(user.id) }} aria-hidden="true">
      {initials(user.name)}
    </span>
  );
}
