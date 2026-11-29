import { screen } from '@testing-library/react';
import { renderWrapper } from '@/test-utils/render';
import { makeFakeOfferDetails } from '@/test-utils/mocks';
import OfferInfo from './offer-info';

describe('OfferInfo', () => {
  it('перечисляет тип жилья, спальни и вместимость', () => {
    renderWrapper(<OfferInfo offer={makeFakeOfferDetails('1')} />);

    expect(screen.getByText('Apartment')).toBeInTheDocument();
    expect(screen.getByText('2 Bedrooms')).toBeInTheDocument();
    expect(screen.getByText('Max 3 adults')).toBeInTheDocument();
  });

  it('выводит цену и всё, что есть внутри', () => {
    renderWrapper(<OfferInfo offer={makeFakeOfferDetails('1')} />);

    expect(screen.getByText(/120/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /what.s inside/i })).toBeInTheDocument();
    expect(screen.getByText('Wi-Fi')).toBeInTheDocument();
    expect(screen.getByText('Kitchen')).toBeInTheDocument();
  });
});
