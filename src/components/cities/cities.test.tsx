import { fireEvent, screen } from '@testing-library/react';
import { renderWrapper } from '@/test-utils/render';
import { makeFakeOfferPreview } from '@/test-utils/mocks';
import Cities from './cities';

vi.mock('@/components/map/map.tsx', () => ({
  default: ({ selectedPointId }: { selectedPointId?: string }) => (
    <div data-testid="map" data-selected={selectedPointId ?? ''} />
  ),
}));

describe('Cities', () => {
  it('показывает список предложений и карту', () => {
    const offers = [makeFakeOfferPreview('1'), makeFakeOfferPreview('2')];

    renderWrapper(<Cities offers={offers} city={offers[0].city.location} cityName="Paris" />);

    expect(screen.getByText('2 places to stay in Paris')).toBeInTheDocument();
    expect(screen.getByTestId('map')).toBeInTheDocument();
  });

  it('подсвечивает на карте карточку под курсором и снимает подсветку', () => {
    const offers = [makeFakeOfferPreview('1')];

    renderWrapper(<Cities offers={offers} city={offers[0].city.location} cityName="Paris" />);

    const card = screen.getByRole('article');
    fireEvent.mouseEnter(card);
    expect(screen.getByTestId('map')).toHaveAttribute('data-selected', '1');

    fireEvent.mouseLeave(card);
    expect(screen.getByTestId('map')).toHaveAttribute('data-selected', '');
  });
});
