import { screen } from '@testing-library/react';
import { renderWrapper } from '@/test-utils/render';
import { makeFakeOfferPreview } from '@/test-utils/mocks';
import NearPlaces from './near-places';

describe('NearPlaces', () => {
  it('подписывает блок и берёт вариант «рядом»', () => {
    renderWrapper(<NearPlaces offers={[makeFakeOfferPreview('1'), makeFakeOfferPreview('2')]} />);

    expect(
      screen.getByRole('heading', { name: 'Other places in the neighbourhood' })
    ).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(2);
    expect(screen.getAllByRole('article')[0].parentElement).toHaveClass('near-places__list');
  });
});
