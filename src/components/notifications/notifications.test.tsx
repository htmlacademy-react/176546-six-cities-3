import { renderWrapper } from '@/test-utils/render';
import { makeFakeStore } from '@/test-utils/mocks';
import { toast } from 'react-toastify';
import Notifications from './notifications';

vi.mock('react-toastify', () => ({
  toast: { error: vi.fn(), info: vi.fn(), success: vi.fn() },
}));

const itemsState = (
  items: { id: string; type: 'error' | 'info' | 'success'; message: string }[]
) => ({
  notifications: { ...makeFakeStore().notifications, items },
});

beforeEach(() => {
  vi.clearAllMocks();
});

describe('Notifications', () => {
  it('показывает каждое уведомление через toast', () => {
    renderWrapper(<Notifications />, {
      initialState: itemsState([
        { id: '1', type: 'error', message: 'Не удалось загрузить' },
        { id: '2', type: 'success', message: 'Готово' },
      ]),
    });

    expect(toast.error).toHaveBeenCalledWith('Не удалось загрузить', expect.any(Object));
    expect(toast.success).toHaveBeenCalledWith('Готово', expect.any(Object));
  });

  it('не дублирует уже показанное уведомление', () => {
    const { rerender } = renderWrapper(<Notifications />, {
      initialState: itemsState([{ id: '1', type: 'error', message: 'Ошибка' }]),
    });

    rerender(<Notifications />);

    expect(toast.error).toHaveBeenCalledTimes(1);
  });

  it('ничего не рендерит в разметку', () => {
    const { container } = renderWrapper(<Notifications />, {
      initialState: itemsState([]),
    });

    expect(container).toBeEmptyDOMElement();
  });
});
