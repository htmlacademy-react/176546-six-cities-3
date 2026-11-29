import { renderWrapper } from '@/test-utils/render';
import { makeFakeOfferPreview } from '@/test-utils/mocks';
import Map from './map';

const fakeMap = vi.hoisted(() => ({ setView: vi.fn(), fitBounds: vi.fn() }));

vi.mock('@/hooks/use-map.ts', () => ({ default: () => fakeMap }));
vi.mock('@/hooks/use-map-markers', () => ({ default: vi.fn() }));
vi.mock('leaflet', () => ({ default: { latLngBounds: vi.fn(() => 'bounds') } }));

const city = { latitude: 48.85661, longitude: 2.351499, zoom: 13 };

describe('Map', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('оставляет в разметке класс карты и контейнер', () => {
    const { container } = renderWrapper(<Map className="cities__map" city={city} offers={[]} />);

    const section = container.firstElementChild as HTMLElement;

    expect(section).toHaveClass('cities__map');
    expect(section).toHaveClass('map');
  });

  it('без предложений центрируется по городу', () => {
    renderWrapper(<Map className="cities__map" city={city} offers={[]} />);

    expect(fakeMap.setView).toHaveBeenCalledWith([48.85661, 2.351499], 13);
  });

  it('с предложениями вписывает все точки в видимую область', () => {
    renderWrapper(<Map className="offer__map" city={city} offers={[makeFakeOfferPreview('1')]} />);

    expect(fakeMap.fitBounds).toHaveBeenCalledWith('bounds', { padding: [40, 40], maxZoom: 13 });
    expect(fakeMap.setView).not.toHaveBeenCalled();
  });
});
