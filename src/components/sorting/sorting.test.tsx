import { fireEvent, screen } from '@testing-library/react';
import { renderWrapper } from '@/test-utils/render';
import { makeOffersState } from '@/test-utils/mocks';
import { RequestStatus } from '@/store/types';
import Sorting from './sorting';

describe('Sorting', () => {
  it('показывает текущий тип сортировки и прячет список', () => {
    renderWrapper(<Sorting />);

    expect(screen.getByRole('button', { name: /Popular/ })).toHaveTextContent('Popular');
    expect(screen.getByRole('button', { name: /Popular/ })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
  });

  it('раскрывается по клику и показывает все варианты', () => {
    renderWrapper(<Sorting />);

    fireEvent.click(screen.getByRole('button', { name: /Popular/ }));

    expect(screen.getByRole('button', { name: /Popular/ })).toHaveAttribute(
      'aria-expanded',
      'true'
    );
    expect(screen.getAllByRole('option')).toHaveLength(4);
  });

  it('по выбору варианта отправляет смену сортировки', () => {
    const { mockStore } = renderWrapper(<Sorting />, {
      initialState: { offers: makeOffersState(RequestStatus.Success) },
    });

    fireEvent.click(screen.getByRole('button', { name: /Popular/ }));
    fireEvent.click(screen.getByRole('option', { name: 'Price: low to high' }));

    expect(mockStore.getActions()).toContainEqual({
      type: 'offers/changeSortType',
      payload: 'PriceAsc',
    });
  });

  it('закрывается по Escape', () => {
    renderWrapper(<Sorting />);

    const toggle = screen.getByRole('button', { name: /Popular/ });
    fireEvent.click(toggle);
    fireEvent.keyDown(toggle, { key: 'Escape' });

    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  it('помечает выбранный вариант активным', () => {
    renderWrapper(<Sorting />, {
      initialState: { offers: { ...makeOffersState(RequestStatus.Success), sortType: 'TopRated' } },
    });

    expect(screen.getByRole('button', { name: /Top rated first/ })).toBeInTheDocument();
  });
});
