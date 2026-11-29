import { screen } from '@testing-library/react';
import { renderWrapper } from '@/test-utils/render';
import { makeFakeReview, makeFakeStore } from '@/test-utils/mocks';
import { AuthorizationStatus } from '@/const';
import OfferReviews from './offer-reviews';

const MESSAGE_PREFIX = 'Отзыв ';

const commentsState = (reviews = [makeFakeReview('1', 'Старый')]) => ({
  offer: { ...makeFakeStore().offer, comments: reviews },
});

const authState = () => ({
  auth: { ...makeFakeStore().auth, authorizationStatus: AuthorizationStatus.Auth },
});

describe('OfferReviews', () => {
  it('считает все отзывы и выводит их', () => {
    renderWrapper(<OfferReviews offerId="1" />, {
      initialState: commentsState([makeFakeReview('1', 'Первый'), makeFakeReview('2', 'Второй')]),
    });

    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('Первый')).toBeInTheDocument();
    expect(screen.getByText('Второй')).toBeInTheDocument();
  });

  it('сортирует отзывы от новых к старым', () => {
    renderWrapper(<OfferReviews offerId="1" />, {
      initialState: commentsState([
        { ...makeFakeReview('1', 'Старый'), date: '2026-01-10T10:00:00.000Z' },
        { ...makeFakeReview('2', 'Новый'), date: '2026-11-20T10:00:00.000Z' },
      ]),
    });

    const items = screen.getAllByRole('listitem');

    expect(items[0]).toHaveTextContent('Новый');
    expect(items[1]).toHaveTextContent('Старый');
  });

  it('показывает не больше десяти отзывов, но считает все', () => {
    const reviews = Array.from({ length: 12 }, (_, index) =>
      makeFakeReview(String(index), MESSAGE_PREFIX + String(index))
    );

    renderWrapper(<OfferReviews offerId="1" />, { initialState: commentsState(reviews) });

    expect(screen.getAllByRole('listitem')).toHaveLength(10);
    expect(screen.getByText('12')).toBeInTheDocument();
  });

  it('прячет форму от гостя и показывает её автору', () => {
    const { unmount } = renderWrapper(<OfferReviews offerId="1" />, {
      initialState: commentsState([]),
    });

    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    unmount();

    renderWrapper(<OfferReviews offerId="1" />, {
      initialState: { ...commentsState([]), ...authState() },
    });

    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('не падает, когда отзывов ещё нет', () => {
    renderWrapper(<OfferReviews offerId="1" />, { initialState: commentsState([]) });

    expect(screen.getByText('0')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Reviews/ })).toBeInTheDocument();
  });
});
