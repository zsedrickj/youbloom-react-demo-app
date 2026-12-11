import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App.jsx';
import { AuthProvider } from '../context/AuthContext.jsx';

const users = [
  { id: 1, name: 'Leanne Graham', username: 'Bret', email: 'leanne@april.biz', company: { name: 'Romaguera-Crona' } },
  { id: 2, name: 'Ervin Howell', username: 'Antonette', email: 'shanna@melissa.tv', company: { name: 'Deckow-Crist' } },
];

function renderApp(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </MemoryRouter>
  );
}

beforeEach(() => {
  global.fetch = jest.fn(() => Promise.resolve({ ok: true, json: () => Promise.resolve(users) }));
});

describe('Login page', () => {
  it('redirects to login when not signed in', () => {
    renderApp('/');
    expect(screen.getByRole('heading', { name: 'Log in' })).toBeInTheDocument();
  });

  it('shows an error for an empty number', async () => {
    renderApp('/login');
    await userEvent.click(screen.getByRole('button', { name: 'Log in' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Phone number is required.');
  });

  it('shows an error when the country code is missing', async () => {
    renderApp('/login');
    await userEvent.type(screen.getByLabelText('Phone number'), '0712345678');
    await userEvent.click(screen.getByRole('button', { name: 'Log in' }));
    expect(screen.getByRole('alert')).toHaveTextContent(/country code/);
  });

  it('logs in with the demo number, saves it and shows the user list', async () => {
    renderApp('/login');
    await userEvent.type(screen.getByLabelText('Phone number'), '+254712345678');
    await userEvent.click(screen.getByRole('button', { name: 'Log in' }));
    expect(await screen.findByText('Leanne Graham')).toBeInTheDocument();
    expect(localStorage.getItem('demo-app-phone')).toBe('+254712345678');
  });
});

describe('Main page', () => {
  beforeEach(() => localStorage.setItem('demo-app-phone', '+254712345678'));

  it('filters the list as the user types', async () => {
    renderApp('/');
    expect(screen.getByText('Loading users…')).toBeInTheDocument();
    await screen.findByText('Leanne Graham');
    await userEvent.type(screen.getByLabelText('Search users'), 'ervin');
    expect(screen.queryByText('Leanne Graham')).not.toBeInTheDocument();
    expect(screen.getByText('Ervin Howell')).toBeInTheDocument();
  });

  it('shows an error when the request fails', async () => {
    global.fetch = jest.fn(() => Promise.resolve({ ok: false, status: 500 }));
    renderApp('/');
    expect(await screen.findByRole('alert')).toHaveTextContent('Request failed (500)');
  });
});
