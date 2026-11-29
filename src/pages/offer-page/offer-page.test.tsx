import { render, screen } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';
import { ApiRoute } from '@/const';
import { rootReducer } from '@/store/root-reducer';
import { RequestStatus } from '@/store/types';
import type { RootState } from '@/store';
import { makeFakeOfferDetails, makeFakeStore, makeOffersState } from '@/test-utils/mocks';
import OfferPage from './offer-page';

vi.mock('@/components/map/map.tsx', () => ({ default: () => <div data-testid="map" /> }));

const renderOffer = (route: string, initialState: Partial<RootState>, setup: (a: MockAdapter) => void) => {
  const api = axios.create();
  const adapter = new MockAdapter(api);
  setup(adapter);
  const store = configureStore({
    reducer: rootReducer,
    preloadedState: makeFakeStore(initialState),
    middleware: (getDefault) => getDefault({ thunk: { extraArgument: api } }),
  });

  render(
    <Provider store={store}>
      <HelmetProvider>
        <MemoryRouter initialEntries={[route]}>
          <Routes>
            <Route path="/offer/:id" element={<OfferPage />} />
            <Route path="/404" element={<p>Not Found</p>} />
          </Routes>
        </MemoryRouter>
      </HelmetProvider>
    </Provider>
  );
};

describe('страница предложения', () => {
  it('не уводит на 404, если в хранилище остался другой оффер', async () => {
    const secondOffer = { ...makeFakeOfferDetails('2'), title: 'Второй оффер' };

    renderOffer(
      '/offer/2',
      {
        offer: {
          ...makeFakeStore().offer,
          offer: makeFakeOfferDetails('1'),
          offerStatus: RequestStatus.Success,
        },
        offers: makeOffersState(RequestStatus.Success),
      },
      (adapter) => {
        adapter.onGet(`${ApiRoute.Offers}/2`).reply(200, secondOffer);
        adapter.onGet(`${ApiRoute.Offers}/2${ApiRoute.Nearby}`).reply(200, []);
        adapter.onGet(`${ApiRoute.Comments}/2`).reply(200, []);
      }
    );

    expect(await screen.findByRole('heading', { level: 1, name: 'Второй оффер' })).toBeInTheDocument();
    expect(screen.queryByText('Not Found')).not.toBeInTheDocument();
  });

  it('показывает 404, если сервер не нашёл оффер', async () => {
    renderOffer(
      '/offer/404',
      { offers: makeOffersState(RequestStatus.Success) },
      (adapter) => {
        adapter.onGet(`${ApiRoute.Offers}/404`).reply(404, {});
        adapter.onGet(`${ApiRoute.Offers}/404${ApiRoute.Nearby}`).reply(404, {});
        adapter.onGet(`${ApiRoute.Comments}/404`).reply(404, {});
      }
    );

    expect(await screen.findByText('Not Found')).toBeInTheDocument();
  });
});
