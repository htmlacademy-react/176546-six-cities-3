import { screen } from '@testing-library/react';
import { renderWrapper } from '@/test-utils/render';
import { makeFakeOfferPreview } from '@/test-utils/mocks';
import PlacesList from './places-list';

const offers = [makeFakeOfferPreview('1'), makeFakeOfferPreview('2')];

describe('PlacesList', () => {
  it('рисует по карточке на каждое предложение', () => {
    renderWrapper(<PlacesList offers={offers} />);

    expect(screen.getAllByRole('article')).toHaveLength(2);
  });

  it('на главной берёт класс списка городов', () => {
    renderWrapper(<PlacesList offers={offers} />);

    expect(screen.getAllByRole('article')[0].parentElement).toHaveClass('cities__places-list');
  });

  it('рядом с оффером берёт класс списка соседей', () => {
    renderWrapper(<PlacesList offers={offers} variant="near-places" />);

    expect(screen.getAllByRole('article')[0].parentElement).toHaveClass('near-places__list');
  });
});
