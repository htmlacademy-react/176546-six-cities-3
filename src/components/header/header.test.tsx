import { screen } from '@testing-library/react';
import { renderWrapper } from '@/test-utils/render';
import { makeFakeAuthInfo, makeFakeStore } from '@/test-utils/mocks';
import { AuthorizationStatus } from '@/const';
import Header from './header';

const authState = () => ({
  auth: {
    ...makeFakeStore().auth,
    authorizationStatus: AuthorizationStatus.Auth,
    user: makeFakeAuthInfo(),
  },
  favorites: { ...makeFakeStore().favorites, favoriteIds: ['1', '2', '3'] },
});

describe('Header', () => {
  it('гостю показывает ссылку на вход', () => {
    renderWrapper(<Header />);

    expect(screen.getByRole('link', { name: /Sign in/ })).toHaveAttribute('href', '/login');
  });

  it('авторизованному показывает почту, счётчик избранного и выход', () => {
    renderWrapper(<Header />, { initialState: authState() });

    expect(screen.getByText('user@example.com')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('Sign out')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /user@example.com/ })).toHaveAttribute(
      'href',
      '/favorites'
    );
  });

  it('без showNav оставляет только логотип', () => {
    renderWrapper(<Header showNav={false} />, { initialState: authState() });

    expect(screen.queryByText('Sign out')).not.toBeInTheDocument();
    expect(screen.queryByText('Sign in')).not.toBeInTheDocument();
    expect(screen.getByAltText('6 cities logo')).toBeInTheDocument();
  });
});
