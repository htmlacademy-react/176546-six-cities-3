import { screen } from '@testing-library/react';
import { renderWrapper } from '@/test-utils/render';
import { makeFakeOfferPreview } from '@/test-utils/mocks';
import MapSection from './map-section';

vi.mock('@/components/map/map.tsx', () => ({
  default: ({ className, selectedPointId }: { className: string; selectedPointId?: string }) => (
    <div data-testid="map" data-class={className} data-selected={selectedPointId ?? ''} />
  ),
}));

describe('MapSection', () => {
  it('прячет карту в правую колонку и передаёт ей класс и точку', () => {
    const offers = [makeFakeOfferPreview('1')];

    renderWrapper(
      <MapSection city={offers[0].city.location} offers={offers} selectedPointId="1" />
    );

    const map = screen.getByTestId('map');

    expect(map).toHaveAttribute('data-class', 'cities__map');
    expect(map).toHaveAttribute('data-selected', '1');
    expect(map.parentElement).toHaveClass('cities__right-section');
  });
});
