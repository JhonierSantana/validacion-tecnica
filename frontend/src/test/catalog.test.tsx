import { AppProviders } from '@app/providers/AppProviders';
import { routes } from '@app/router/router';
import { httpClient } from '@shared/api/httpClient';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import type { InternalAxiosRequestConfig } from 'axios';
import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const category = { id: 1, name: 'Alimentos', slug: 'alimentos' };
const product = {
  id: 1,
  name: 'Café de Nariño',
  price: 28000,
  imageUrl: '/uploads/a.png',
  categoryId: 1,
  category,
  createdAt: '2026-01-01T00:00:00Z',
};
let requests: InternalAxiosRequestConfig[] = [];

beforeEach(() => {
  requests = [];
  httpClient.defaults.adapter = async (config) => {
    requests.push(config);
    const data =
      config.url === '/categories'
        ? [category]
        : { items: [product], total: 1, page: 1, limit: 12 };
    return { data, status: 200, statusText: 'OK', headers: {}, config };
  };
});

afterEach(cleanup);

const renderAt = (path: string) =>
  render(
    <AppProviders>
      <RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />
    </AppProviders>,
  );

const productRequests = () => requests.filter((request) => request.url === '/products');

describe('catalog', () => {
  it('lists products with the price in Colombian pesos', async () => {
    renderAt('/');

    expect(await screen.findByRole('heading', { name: 'Café de Nariño' })).toBeTruthy();
    expect(screen.getByText(/28\.000/)).toBeTruthy();
  });

  it('sends the search and the category to the API', async () => {
    renderAt('/');
    const chip = await screen.findByRole('button', { name: 'Alimentos' });

    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'café' } });
    fireEvent.click(chip);

    await waitFor(() =>
      expect(productRequests().at(-1)?.params).toMatchObject({ search: 'café', categoryId: 1 }),
    );
  });
});

describe('global states', () => {
  it('shows the empty state when there are no products', async () => {
    httpClient.defaults.adapter = async (config) => ({
      data: config.url === '/categories' ? [] : { items: [], total: 0, page: 1, limit: 12 },
      status: 200,
      statusText: 'OK',
      headers: {},
      config,
    });
    renderAt('/');

    expect(await screen.findByText('Todavía no hay productos en Market')).toBeTruthy();
  });

  it('shows the error state when the API is down', async () => {
    httpClient.defaults.adapter = async () => Promise.reject(new Error('offline'));
    renderAt('/');

    expect(await screen.findByRole('button', { name: 'Intentar de nuevo' })).toBeTruthy();
  });

  it('shows the not found page for unknown routes', () => {
    renderAt('/no-existe');

    expect(screen.getByText('Esta página no existe')).toBeTruthy();
  });
});

describe('publish modal', () => {
  it('publishes, closes and reloads the catalog', async () => {
    URL.createObjectURL = () => 'blob:preview';
    URL.revokeObjectURL = () => {};
    renderAt('/publicar');

    const photo = new File(['x'], 'foto.png', { type: 'image/png' });
    const input = document.querySelector('input[type=file]') as HTMLInputElement;
    fireEvent.change(input, { target: { files: [photo] } });
    fireEvent.change(screen.getByLabelText('Nombre del producto'), { target: { value: 'Panela' } });
    fireEvent.change(screen.getByLabelText('Precio'), { target: { value: '6.500' } });
    fireEvent.mouseDown(screen.getByRole('combobox', { name: 'Categoría' }));
    fireEvent.click(await screen.findByRole('option', { name: 'Alimentos' }));
    const before = productRequests().filter((request) => request.method === 'get').length;
    fireEvent.click(screen.getByRole('button', { name: 'Publicar' }));

    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(productRequests().some((request) => request.method === 'post')).toBe(true);
    await waitFor(() =>
      expect(
        productRequests().filter((request) => request.method === 'get').length,
      ).toBeGreaterThan(before),
    );
  });

  it('opens over the catalog and closes back to it', async () => {
    renderAt('/');

    fireEvent.click(screen.getByRole('link', { name: 'Publicar producto' }));
    expect(await screen.findByRole('dialog', { name: 'Publique su producto' })).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Cerrar' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  });

  it('shows every validation error and does not call the API', async () => {
    renderAt('/publicar');

    fireEvent.click(screen.getByRole('button', { name: 'Publicar' }));

    for (const message of [
      'La foto es obligatoria',
      'Escriba el nombre del producto',
      'Escriba el precio',
      'Escoja una categoría',
    ]) {
      expect(await screen.findByText(message)).toBeTruthy();
    }
    expect(requests.some((request) => request.method === 'post')).toBe(false);
  });
});
