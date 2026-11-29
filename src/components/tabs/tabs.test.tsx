import { fireEvent, screen } from '@testing-library/react';
import { renderWrapper } from '@/test-utils/render';
import { CITIES } from '@/const';
import Tabs from './tabs';

describe('Tabs', () => {
  it('выводит все города и помечает активный', () => {
    renderWrapper(<Tabs activeCityName="Cologne" />);

    expect(screen.getAllByRole('link')).toHaveLength(CITIES.length);
    expect(screen.getByRole('link', { name: 'Cologne' })).toHaveClass('tabs__item--active');
    expect(screen.getByRole('link', { name: 'Paris' })).not.toHaveClass('tabs__item--active');
  });

  it('по клику отправляет смену города', () => {
    const { mockStore } = renderWrapper(<Tabs activeCityName="Paris" />);

    fireEvent.click(screen.getByRole('link', { name: 'Amsterdam' }));

    expect(mockStore.getActions()).toContainEqual({
      type: 'offers/changeCity',
      payload: 'Amsterdam',
    });
  });
});
