import { fireEvent, screen } from '@testing-library/react';
import { renderWrapper } from '@/test-utils/render';
import { makeFakeOfferPreview } from '@/test-utils/mocks';
import PlaceCard from './place-card';

describe('PlaceCard', () => {
  it('ведёт на страницу своего оффера', () => {
    renderWrapper(<PlaceCard offer={makeFakeOfferPreview('7')} />);

    expect(screen.getAllByRole('link')[0]).toHaveAttribute('href', '/offer/7');
  });

  it('показывает название, тип и цену', () => {
    renderWrapper(<PlaceCard offer={makeFakeOfferPreview('1')} />);

    expect(screen.getByRole('heading', { name: 'Уютная студия' })).toBeInTheDocument();
    expect(screen.getByText('Apartment')).toBeInTheDocument();
    expect(screen.getByText(/120/)).toBeInTheDocument();
  });

  it('берёт размеры картинки для своего варианта', () => {
    const { unmount } = renderWrapper(<PlaceCard offer={makeFakeOfferPreview('1')} />);

    expect(screen.getByAltText('Уютная студия')).toHaveAttribute('width', '260');
    unmount();

    renderWrapper(<PlaceCard offer={makeFakeOfferPreview('1')} variant="favorites" />);

    expect(screen.getByAltText('Уютная студия')).toHaveAttribute('width', '150');
  });

  it('помечает премиум-предложение', () => {
    renderWrapper(<PlaceCard offer={{ ...makeFakeOfferPreview('1'), isPremium: true }} />);

    expect(screen.getByText('Premium')).toBeInTheDocument();
  });

  it('сообщает наружу, когда курсор вошёл и ушёл', () => {
    const onCardHover = vi.fn();

    renderWrapper(<PlaceCard offer={makeFakeOfferPreview('5')} onCardHover={onCardHover} />);

    const card = screen.getByRole('article');
    fireEvent.mouseEnter(card);
    fireEvent.mouseLeave(card);

    expect(onCardHover).toHaveBeenNthCalledWith(1, '5');
    expect(onCardHover).toHaveBeenNthCalledWith(2, null);
  });
});
