import { screen } from '@testing-library/react';
import { renderWrapper } from '@/test-utils/render';
import { makeFakeReview } from '@/test-utils/mocks';
import ReviewsItem from './reviews-item';

describe('ReviewsItem', () => {
  it('выводит автора, текст, оценку и дату', () => {
    renderWrapper(<ReviewsItem review={makeFakeReview('1', 'Всё понравилось')} />);

    expect(screen.getByText('Всё понравилось')).toBeInTheDocument();
    expect(screen.getByText('Angelina')).toBeInTheDocument();
    expect(screen.getByText('November 2026')).toHaveAttribute(
      'dateTime',
      '2026-11-24T10:00:00.000Z'
    );
  });

  it('показывает аватар автора отзыва, а не хоста', () => {
    renderWrapper(<ReviewsItem review={makeFakeReview('1')} />);

    expect(screen.getByAltText('Angelina avatar')).toBeInTheDocument();
  });

  it('заливает звёзды по рейтингу отзыва', () => {
    renderWrapper(<ReviewsItem review={{ ...makeFakeReview('1'), rating: 4 }} />);

    expect(screen.getByTestId('rating-stars-fill')).toHaveStyle({ width: '80%' });
  });
});
