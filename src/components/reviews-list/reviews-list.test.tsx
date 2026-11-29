import { screen } from '@testing-library/react';
import { renderWrapper } from '@/test-utils/render';
import { makeFakeReview } from '@/test-utils/mocks';
import ReviewsList from './reviews-list';

describe('ReviewsList', () => {
  it('выводит по элементу на каждый отзыв', () => {
    renderWrapper(
      <ReviewsList reviews={[makeFakeReview('1', 'Первый'), makeFakeReview('2', 'Второй')]} />
    );

    expect(screen.getByText('Первый')).toBeInTheDocument();
    expect(screen.getByText('Второй')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  it('оставляет пустой список без отзывов', () => {
    renderWrapper(<ReviewsList reviews={[]} />);

    expect(screen.getByRole('list')).toBeEmptyDOMElement();
  });
});
