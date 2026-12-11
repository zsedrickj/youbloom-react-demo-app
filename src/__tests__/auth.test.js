import { checkLogin } from '../services/auth.js';
import filterUsers from '../utils/filterUsers.js';

describe('checkLogin', () => {
  it('requires a number', () => {
    expect(checkLogin('')).toBe('Phone number is required.');
    expect(checkLogin('   ')).toBe('Phone number is required.');
  });

  it('requires a country code', () => {
    expect(checkLogin('0712345678')).toMatch(/country code/);
  });

  it('rejects malformed numbers', () => {
    expect(checkLogin('+254 71abc')).toMatch(/valid phone number/);
  });

  it('rejects well-formed numbers that are not registered', () => {
    expect(checkLogin('+254700000000')).toMatch(/not registered/);
  });

  it('accepts the demo number, ignoring surrounding spaces', () => {
    expect(checkLogin(' +254712345678 ')).toBeNull();
  });
});

describe('filterUsers', () => {
  const users = [
    { name: 'Leanne Graham', username: 'Bret', email: 'a@x.com', company: { name: 'Romaguera' } },
    { name: 'Ervin Howell', username: 'Antonette', email: 'b@y.com', company: { name: 'Deckow' } },
  ];

  it('returns everything for an empty query', () => {
    expect(filterUsers(users, '  ')).toHaveLength(2);
  });

  it('matches name, username, email and company, case-insensitively', () => {
    expect(filterUsers(users, 'leanne')).toEqual([users[0]]);
    expect(filterUsers(users, 'ANTON')).toEqual([users[1]]);
    expect(filterUsers(users, 'y.com')).toEqual([users[1]]);
    expect(filterUsers(users, 'romag')).toEqual([users[0]]);
  });
});
