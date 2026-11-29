import { screen } from '@testing-library/react';
import { renderWrapper } from '@/test-utils/render';
import MainEmpty from './main-empty';

describe('MainEmpty', () => {
  it('сообщает, что предложений нет', () => {
    renderWrapper(<MainEmpty cityName="Paris" />);

    expect(screen.getByText('No places to stay available')).toBeInTheDocument();
  });

  it('называет город, в котором искали', () => {
    renderWrapper(<MainEmpty cityName="Amsterdam" />);

    expect(screen.getByText(/could not find any property available/i)).toHaveTextContent(
      'Amsterdam'
    );
  });
});
