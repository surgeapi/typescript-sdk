// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Surge from '@surgeapi/node';

const client = new Surge({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource accounts', () => {
  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.accounts.create({ name: 'Account #2840 - DT Precision Auto' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('create: required and optional params', async () => {
    const response = await client.accounts.create({
      name: 'Account #2840 - DT Precision Auto',
      brand_name: 'DT Precision Auto',
      organization: {
        address: {
          country: 'US',
          line1: '2640 Huron St',
          line2: null,
          locality: 'Los Angeles',
          name: 'DT Precision Auto',
          postal_code: '90065',
          region: 'CA',
        },
        contact: {
          email: 'dom@dtprecisionauto.com',
          first_name: 'Dominic',
          last_name: 'Toretto',
          phone_number: '+13235556439',
          title: 'other',
          title_other: 'Owner',
        },
        country: 'US',
        email: 'dom@dtprecisionauto.com',
        identifier: '123456789',
        identifier_type: 'ein',
        industry: 'automotive',
        mobile_number: '+13235556439',
        regions_of_operation: ['usa_and_canada'],
        registered_name: 'DT Precision Auto LLC',
        stock_exchange: null,
        stock_symbol: null,
        type: 'llc',
        website: 'https://dtprecisionauto.com',
      },
      time_zone: 'America/Los_Angeles',
    });
  });

  // Mock server tests are disabled
  test.skip('retrieve', async () => {
    const responsePromise = client.accounts.retrieve('acct_01jpqjvfg9enpt7pyxd60pcmxj');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('update', async () => {
    const responsePromise = client.accounts.update('acct_01jpqjvfg9enpt7pyxd60pcmxj', {});
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.accounts.list();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('list: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.accounts.list({ after: 'after', before: 'before' }, { path: '/_stainless_unknown_path' }),
    ).rejects.toThrow(Surge.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('archive', async () => {
    const responsePromise = client.accounts.archive('acct_01jpqjvfg9enpt7pyxd60pcmxj');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('retrieveStatus', async () => {
    const responsePromise = client.accounts.retrieveStatus('acct_01jpqjvfg9enpt7pyxd60pcmxj');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('retrieveStatus: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.accounts.retrieveStatus(
        'acct_01jpqjvfg9enpt7pyxd60pcmxj',
        { capabilities: ['local_messaging'] },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Surge.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('retrieveUsage: only required params', async () => {
    const responsePromise = client.accounts.retrieveUsage('acct_01j9a43avnfqzbjfch6pygv1td', {
      end_time: '2026-04-09T16:03:00Z',
      start_time: '2026-04-09T15:03:00Z',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('retrieveUsage: required and optional params', async () => {
    const response = await client.accounts.retrieveUsage('acct_01j9a43avnfqzbjfch6pygv1td', {
      end_time: '2026-04-09T16:03:00Z',
      start_time: '2026-04-09T15:03:00Z',
    });
  });
});
