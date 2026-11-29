import { screen } from '@testing-library/react';
import { renderWrapper } from '@/test-utils/render';
import FavoritesEmpty from './favorites-empty';

describe('FavoritesEmpty', () => {
  it('показывает заглушку и пояснение', () => {
    renderWrapper(<FavoritesEmpty />);

    expect(screen.getByText('Nothing yet saved.')).toBeInTheDocument();
    expect(
      screen.getByText('Save properties to narrow down search or plan your future trips.')
    ).toBeInTheDocument();
  });

  it('прячет заголовок от глаз, но оставляет его для скринридера', () => {
    renderWrapper(<FavoritesEmpty />);

    expect(screen.getByText('Favorites (empty)')).toHaveClass('visually-hidden');
  });
});
