import { screen } from '@testing-library/react';
import { renderWrapper } from '@/test-utils/render';
import { makeFakeOfferDetails } from '@/test-utils/mocks';
import OfferHost from './offer-host';

describe('OfferHost', () => {
  it('показывает заголовок, хозяина и описание', () => {
    const { host, description } = makeFakeOfferDetails('1');

    renderWrapper(<OfferHost host={host} description={description} />);

    expect(screen.getByRole('heading', { name: 'Meet the host' })).toBeInTheDocument();
    expect(screen.getByText(host.name)).toBeInTheDocument();
    expect(screen.getByText(description)).toBeInTheDocument();
  });

  it('берёт картинку с alt хоста, а не гостя', () => {
    const { host, description } = makeFakeOfferDetails('1');

    renderWrapper(<OfferHost host={host} description={description} />);

    expect(screen.getByAltText('Host avatar')).toBeInTheDocument();
  });

  it('помечает pro-хозяина', () => {
    const { host, description } = makeFakeOfferDetails('1');

    renderWrapper(<OfferHost host={host} description={description} />);

    expect(screen.getByText('Pro')).toBeInTheDocument();
  });
});
