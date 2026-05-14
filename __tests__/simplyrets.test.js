import { fetchListings } from '../lib/simplyrets';

describe('fetchListings', () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  it('calls the SimplyRETS API with auth and returns JSON', async () => {
    const payload = [{ mlsId: 'test-1' }];
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => payload,
    });

    const result = await fetchListings();

    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.simplyrets.com/properties',
      expect.objectContaining({
        headers: expect.objectContaining({
          Authorization: expect.stringMatching(/^Basic /),
          Accept: 'application/json',
        }),
      })
    );
    expect(result).toEqual(payload);
  });

  it('throws when the response is not ok', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 500,
      statusText: 'Server Error',
    });

    await expect(fetchListings()).rejects.toThrow(/Failed to fetch listings/);
  });
});
