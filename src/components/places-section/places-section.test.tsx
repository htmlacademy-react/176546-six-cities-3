import { fireEvent, screen } from '@testing-library/react';
import { renderWrapper } from '@/test-utils/render';
import { makeFakeOfferPreview } from '@/test-utils/mocks';
import PlacesSection from './places-section';

const onCardHover = vi.fn();

describe('PlacesSection', () => {
  it('склоняет «place» для одного предложения', () => {
    renderWrapper(
      <PlacesSection
        offers={[makeFakeOfferPreview('1')]}
        cityName="Paris"
        onCardHover={onCardHover}
      />
    );

    expect(screen.getByText('1 place to stay in Paris')).toBeInTheDocument();
  });

  it('ставит множественное число для нескольких', () => {
    renderWrapper(
      <PlacesSection
        offers={[makeFakeOfferPreview('1'), makeFakeOfferPreview('2')]}
        cityName="Cologne"
        onCardHover={onCardHover}
      />
    );

    expect(screen.getByText('2 places to stay in Cologne')).toBeInTheDocument();
  });

  it('показывает сортировку и пробрасывает наведение на карточку', () => {
    renderWrapper(
      <PlacesSection
        offers={[makeFakeOfferPreview('3')]}
        cityName="Paris"
        onCardHover={onCardHover}
      />
    );

    expect(screen.getByText('Sort by')).toBeInTheDocument();

    fireEvent.mouseEnter(screen.getByRole('article'));

    expect(onCardHover).toHaveBeenCalledWith('3');
  });
});
