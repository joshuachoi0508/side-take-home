/**
 * @jest-environment jsdom
 */
import { render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useListings } from '../hooks/useListings';

function ListingsQueryProbe() {
  const { data, isLoading, error } = useListings();

  if (isLoading) {
    return <div>Loading listings…</div>;
  }
  if (error) {
    return <div role="alert">Error</div>;
  }

  return (
    <ul>
      {(data ?? []).map((listing) => (
        <li key={String(listing.mlsId ?? listing.listingId)}>
          {String(listing.mlsId ?? listing.listingId)}
        </li>
      ))}
    </ul>
  );
}

function renderWithClient(ui) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

describe('useListings', () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
  });

  it('calls the listings API via fetch and exposes returned listings', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => [{ mlsId: 'mls-42' }],
    });

    renderWithClient(<ListingsQueryProbe />);

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalled();
    });

    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.simplyrets.com/properties',
      expect.objectContaining({
        headers: expect.objectContaining({
          Accept: 'application/json',
        }),
      })
    );

    expect(await screen.findByRole('listitem')).toHaveTextContent('mls-42');
  });
});
