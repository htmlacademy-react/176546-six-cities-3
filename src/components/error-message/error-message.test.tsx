import { fireEvent, screen } from '@testing-library/react';
import { renderWrapper } from '@/test-utils/render';
import ErrorMessage from './error-message';

describe('ErrorMessage', () => {
  it('показывает заголовок, пояснение и кнопку', () => {
    renderWrapper(<ErrorMessage />);

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Could not load offers')).toBeInTheDocument();
    expect(screen.getByText('Check your connection and try again.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
  });

  it('принимает свой заголовок', () => {
    renderWrapper(<ErrorMessage title="Could not load the offer" />);

    expect(screen.getByText('Could not load the offer')).toBeInTheDocument();
  });

  it('зовёт свой обработчик повтора, если он передан', () => {
    const onRetry = vi.fn();

    renderWrapper(<ErrorMessage onRetry={onRetry} />);
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('без обработчика перезапрашивает предложения сам', () => {
    const { mockStore } = renderWrapper(<ErrorMessage />);

    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect(mockStore.getActions()).toHaveLength(1);
  });
});
