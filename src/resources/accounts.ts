// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { Cursor, type CursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Accounts extends APIResource {
  /**
   * Creates a new Account.
   *
   * @example
   * ```ts
   * const account = await client.accounts.create({
   *   name: 'Account #2840 - DT Precision Auto',
   * });
   * ```
   */
  create(body: AccountCreateParams, options?: RequestOptions): APIPromise<Account> {
    return this._client.post('/accounts', { body, ...options });
  }

  /**
   * Retrieves an Account object.
   *
   * @example
   * ```ts
   * const account = await client.accounts.retrieve(
   *   'acct_01jpqjvfg9enpt7pyxd60pcmxj',
   * );
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<Account> {
    return this._client.get(path`/accounts/${id}`, options);
  }

  /**
   * Updates an Account
   *
   * @example
   * ```ts
   * const account = await client.accounts.update(
   *   'acct_01jpqjvfg9enpt7pyxd60pcmxj',
   * );
   * ```
   */
  update(id: string, body: AccountUpdateParams, options?: RequestOptions): APIPromise<Account> {
    return this._client.patch(path`/accounts/${id}`, { body, ...options });
  }

  /**
   * List all accounts with cursor-based pagination.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const account of client.accounts.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: AccountListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<AccountsCursor, Account> {
    return this._client.getAPIList('/accounts', Cursor<Account>, { query, ...options });
  }

  /**
   * Archives an account and releases all associated resources.
   *
   * **Warning**: This action will:
   *
   * - Release all phone numbers associated with the account
   * - Deactivate all campaigns
   * - Make the account unusable for sending messages
   *
   * This operation is irreversible. If you need to send SMS in the future, you will
   * need to re-register new phone numbers and campaigns.
   *
   * @example
   * ```ts
   * const account = await client.accounts.archive(
   *   'acct_01jpqjvfg9enpt7pyxd60pcmxj',
   * );
   * ```
   */
  archive(id: string, options?: RequestOptions): APIPromise<Account> {
    return this._client.delete(path`/accounts/${id}`, options);
  }

  /**
   * Check an account's status and capabilities
   *
   * @example
   * ```ts
   * const accountStatus = await client.accounts.retrieveStatus(
   *   'acct_01jpqjvfg9enpt7pyxd60pcmxj',
   * );
   * ```
   */
  retrieveStatus(
    accountID: string,
    query: AccountRetrieveStatusParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AccountStatus> {
    return this._client.get(path`/accounts/${accountID}/status`, { query, ...options });
  }

  /**
   * Returns priced usage for an account between `start_time` (inclusive) and
   * `end_time` (exclusive).
   *
   * Both times must be whole UTC minutes and must fall within the last year. The
   * window may span at most 90 days. Prices use the project's current plan rates.
   * Phone number, campaign, and recording storage charges are included when their
   * billing time falls in the window.
   *
   * @example
   * ```ts
   * const accountUsage = await client.accounts.retrieveUsage(
   *   'acct_01j9a43avnfqzbjfch6pygv1td',
   *   {
   *     end_time: '2026-04-09T16:03:00Z',
   *     start_time: '2026-04-09T15:03:00Z',
   *   },
   * );
   * ```
   */
  retrieveUsage(
    accountID: string,
    query: AccountRetrieveUsageParams,
    options?: RequestOptions,
  ): APIPromise<AccountUsage> {
    return this._client.get(path`/accounts/${accountID}/usage`, { query, ...options });
  }
}

export type AccountsCursor = Cursor<Account>;

/**
 * Response containing account information.
 */
export interface Account {
  /**
   * The account ID
   */
  id: string;

  /**
   * The name by which the people this account communicates with know it. If not
   * provided, this will match the name field.
   */
  brand_name: string | null;

  /**
   * The name of the account that will be visible for your internal organizational
   * purposes. This will also be the default public-facing brand name unless you also
   * set a `brand_name`, but otherwise the account name will never be displayed
   * anywhere outside of Surge HQ, and may include your ID for the account or
   * anything else that may help you.
   */
  name: string;

  /**
   * The legal entity on whose behalf the account will be operated.
   */
  organization: Organization;

  /**
   * This is the time zone in which the account is headquartered. This time zone may
   * be used for compliance with TCPA restrictions on when messages may be sent.
   */
  time_zone: string | null;
}

/**
 * Response containing account status information
 */
export interface AccountStatus {
  /**
   * An object where the fields are the capabilities passed in the `capabilities`
   * query param, as in `local_messaging`.
   */
  capabilities: { [key: string]: AccountStatus.Capabilities };
}

export namespace AccountStatus {
  export interface Capabilities {
    /**
     * A list of errors that will need corrected before capability is available to
     * account.
     */
    errors: Array<Capabilities.Error>;

    /**
     * A list of missing fields that are required for the capability. Nested field
     * names are dot-delimited, as in `organization.address.region`.
     */
    fields_needed: Array<string>;

    /**
     * Whether the account is ready for the capability, has errors that need corrected,
     * or is incomplete and requires missing data. If account has both missing and
     * invalid fields, `error` will be preferred over `incomplete`.
     */
    status: 'error' | 'incomplete' | 'ready';
  }

  export namespace Capabilities {
    export interface Error {
      /**
       * A dot-delimited string representing the field that has an error, as in
       * `organization.contact.phone_number`.
       */
      field: string;

      /**
       * A human-readable string explaining the error.
       */
      message: string;

      /**
       * A slug for the error type
       */
      type: string;
    }
  }
}

/**
 * Priced usage for an account over a requested window.
 */
export interface AccountUsage {
  /**
   * Exclusive end of the window, in UTC.
   */
  end_time: string;

  line_items: Array<AccountUsage.LineItem>;

  /**
   * Inclusive start of the window, in UTC.
   */
  start_time: string;

  /**
   * Formatted USD total, such as "$1.25".
   */
  total: string;
}

export namespace AccountUsage {
  export interface LineItem {
    /**
     * Billing category for the line.
     */
    category:
      | 'sms'
      | 'mms'
      | 'secure_messages'
      | 'voice'
      | 'phone_numbers'
      | 'number_lookups'
      | 'recording'
      | 'campaigns'
      | 'registrations'
      | 'verifications';

    /**
     * Number of units in the window.
     */
    count: number;

    /**
     * Description of the line.
     */
    item: string;

    /**
     * Formatted USD total for the line, such as "$1.25".
     */
    total_price: string;

    /**
     * Unit represented by count.
     */
    unit:
      | 'segment'
      | 'message'
      | 'minute'
      | 'phone_number'
      | 'lookup'
      | 'campaign'
      | 'brand'
      | 'verification'
      | 'fee';

    /**
     * Formatted USD price for one unit, such as "$0.0079".
     */
    unit_price: string;
  }
}

/**
 * The legal entity on whose behalf the account will be operated.
 */
export interface Organization {
  /**
   * The address of the organization's headquarters.
   */
  address: Organization.Address;

  /**
   * An object representing an individual who can be contacted if the carriers have
   * any questions about the business.
   */
  contact: Organization.Contact;

  /**
   * The two character ISO 3166 country code for the country in which the
   * organization is headquartered.
   */
  country: string | null;

  /**
   * For publicly traded companies, an email for a representative of the company to
   * whom a verification email will be sent. This must be an email on the same domain
   * as the company's website (e.g. with a website domain of
   * `https://dtprecisionauto.com`, the email must use the same
   * `@dtprecisionauto.com`)
   */
  email: string | null;

  /**
   * The value of the identifier whose type is specified in the identifier_type
   * field. For EIN, can be formatted with or without the hyphen. For CBN, provide 9
   * digits; spaces and hyphens are removed. For canadian_registry_id, provide 2 to
   * 21 characters including any letters, leading zeros, spaces, or hyphens (e.g.
   * BC1234567). For VAT, provide only the numeric portion, between 2 and 20 digits.
   */
  identifier: string | null;

  /**
   * The type of identifier being provided for the organization. Use "ein" for US
   * organizations, "cbn" for a Canadian Business Number or "canadian_registry_id"
   * for a Canadian corporation number or Registry ID, or "vat" for supported
   * international organizations. For Canadian organizations, prefer the BN if it
   * appears in
   * [Corporations Canada](https://ised-isde.canada.ca/cc/lgcy/fdrlCrpSrch.html) or
   * [Canada's Business Registries](https://ised-isde.canada.ca/cbr-rec/). If neither
   * site shows the BN, use the corporation number or Registry ID from the business
   * listing. If the business is not listed in either registry, email registration
   * documentation to support@surge.app; an additional $11 appeal fee is required to
   * register.
   */
  identifier_type: 'ein' | 'cbn' | 'canadian_registry_id' | 'vat' | null;

  /**
   * The industry in which the organization operates.
   */
  industry:
    | 'agriculture'
    | 'automotive'
    | 'banking'
    | 'construction'
    | 'consumer'
    | 'education'
    | 'electronics'
    | 'energy'
    | 'engineering'
    | 'fast_moving_consumer_goods'
    | 'financial'
    | 'fintech'
    | 'food_and_beverage'
    | 'government'
    | 'healthcare'
    | 'hospitality'
    | 'insurance'
    | 'jewelry'
    | 'legal'
    | 'manufacturing'
    | 'media'
    | 'not_for_profit'
    | 'oil_and_gas'
    | 'online'
    | 'professional_services'
    | 'raw_materials'
    | 'real_estate'
    | 'religion'
    | 'retail'
    | 'technology'
    | 'telecommunications'
    | 'transportation'
    | 'travel'
    | null;

  /**
   * For sole proprietors, this must be a valid US or Canadian mobile phone number to
   * which a verification text message will be sent. (E.164 format)
   */
  mobile_number: string | null;

  /**
   * An array of regions in which the organization operates.
   */
  regions_of_operation: Array<
    'africa' | 'asia' | 'australia' | 'europe' | 'latin_america' | 'usa_and_canada'
  > | null;

  /**
   * The legal name of the organization as registered with the IRS or other relevant
   * authorities. For some applications, this will be matched against government
   * records and should include all punctuation and everything else as well.
   */
  registered_name: string | null;

  /**
   * For publicly traded companies, this is the exchange on which the company's stock
   * is traded.
   */
  stock_exchange:
    | 'amex'
    | 'amx'
    | 'asx'
    | 'b3'
    | 'bme'
    | 'bse'
    | 'fra'
    | 'icex'
    | 'jpx'
    | 'jse'
    | 'krx'
    | 'lon'
    | 'nasdaq'
    | 'none'
    | 'nyse'
    | 'nse'
    | 'omx'
    | 'other'
    | 'sehk'
    | 'sgx'
    | 'sse'
    | 'sto'
    | 'swx'
    | 'szse'
    | 'tsx'
    | 'twse'
    | 'vse'
    | null;

  /**
   * For publicly traded companies, the ticker symbol for the company's stock
   */
  stock_symbol: string | null;

  /**
   * The type of organization
   */
  type:
    | 'co_op'
    | 'government'
    | 'llc'
    | 'non_profit'
    | 'partnership'
    | 'private_corporation'
    | 'public_corporation'
    | 'sole_proprietor'
    | null;

  /**
   * The URL of the website for this organization. The website should be publicly
   * available, clearly reflect the organization's purpose, and the URL should start
   * with `https://`
   */
  website: string | null;
}

export namespace Organization {
  /**
   * The address of the organization's headquarters.
   */
  export interface Address {
    /**
     * The two character ISO 3166 country code. If none is provided, the organization's
     * country code will be used.
     */
    country: string | null;

    /**
     * The first line of the address, typically the number and street name
     */
    line1: string | null;

    /**
     * The second line of the address if needed, typically an apartment or suite number
     */
    line2: string | null;

    /**
     * The city or locality
     */
    locality: string | null;

    /**
     * The name to which any mail should be addressed. If none is provided, this will
     * default to the organization's registered_name
     */
    name: string | null;

    /**
     * The postal code
     */
    postal_code: string | null;

    /**
     * The state or region
     */
    region: string | null;
  }

  /**
   * An object representing an individual who can be contacted if the carriers have
   * any questions about the business.
   */
  export interface Contact {
    /**
     * An email address at which the individual can be reached. Typically an email
     * using the same domain name as the website URL will be preferred (e.g. with a
     * website domain of `https://dtprecisionauto.com`, an email like
     * `dom@dtprecisionauto.com` will be preferred over one like
     * `dom@anothergarage.com` or `dom.toretto@gmail.com`)
     */
    email: string | null;

    /**
     * The first name (or given name) of the individual
     */
    first_name: string | null;

    /**
     * The last name (or family name) of the individual
     */
    last_name: string | null;

    /**
     * A phone number at which the individual can be reached (E.164 format)
     */
    phone_number: string | null;

    /**
     * The job title of the individual.
     */
    title: 'ceo' | 'cfo' | 'director' | 'gm' | 'vp' | 'general_counsel' | 'other' | null;

    /**
     * If `other` is provided for the `title` field, this field should be used to
     * provide the title of the individual
     */
    title_other: string | null;
  }
}

export interface AccountCreateParams {
  /**
   * The name of the account that will be visible for your internal organizational
   * purposes. This will also be the default public-facing brand name unless you also
   * set a `brand_name`, but otherwise the account name will never be displayed
   * anywhere outside of Surge HQ, and may include your ID for the account or
   * anything else that may help you.
   */
  name: string;

  /**
   * The name by which the people this account communicates with know it. If not
   * provided, this will match the name field.
   */
  brand_name?: string | null;

  /**
   * Parameters describing the legal entity on whose behalf the account will be
   * operated.
   */
  organization?: AccountCreateParams.Organization;

  /**
   * This is the time zone in which the account is headquartered. This time zone may
   * be used for compliance with TCPA restrictions on when messages may be sent.
   */
  time_zone?: string;
}

export namespace AccountCreateParams {
  /**
   * Parameters describing the legal entity on whose behalf the account will be
   * operated.
   */
  export interface Organization {
    /**
     * The address of the organization's headquarters.
     */
    address?: Organization.Address;

    /**
     * An object representing an individual who can be contacted if Surge or our
     * carrier partners have any questions about the business. If you are registering
     * on behalf of your customer, this must be a contact from your customer's company
     * rather than your own. The individual will likely never be contacted unless there
     * are issues with spam.
     */
    contact?: Organization.Contact | null;

    /**
     * The two character ISO 3166 country code for the country in which the
     * organization is headquartered.
     */
    country?: string | null;

    /**
     * For publicly traded companies, an email for a representative of the company to
     * whom a verification email will be sent. This must be an email on the same domain
     * as the company's website (e.g. with a website domain of
     * `https://dtprecisionauto.com`, the email must use the same
     * `@dtprecisionauto.com`)
     */
    email?: string | null;

    /**
     * The value of the identifier whose type is specified in the identifier_type
     * field. For EIN, can be formatted with or without the hyphen. For CBN, provide 9
     * digits; spaces and hyphens are removed. For canadian_registry_id, provide 2 to
     * 21 characters including any letters, leading zeros, spaces, or hyphens (e.g.
     * BC1234567). For VAT, provide only the numeric portion, between 2 and 20 digits.
     */
    identifier?: string | null;

    /**
     * The type of identifier being provided for the organization. Use "ein" for US
     * organizations, "cbn" for a Canadian Business Number or "canadian_registry_id"
     * for a Canadian corporation number or Registry ID, or "vat" for supported
     * international organizations. For Canadian organizations, prefer the BN if it
     * appears in
     * [Corporations Canada](https://ised-isde.canada.ca/cc/lgcy/fdrlCrpSrch.html) or
     * [Canada's Business Registries](https://ised-isde.canada.ca/cbr-rec/). If neither
     * site shows the BN, use the corporation number or Registry ID from the business
     * listing. If the business is not listed in either registry, email registration
     * documentation to support@surge.app; an additional $11 appeal fee is required to
     * register.
     */
    identifier_type?: 'ein' | 'cbn' | 'canadian_registry_id' | 'vat' | null;

    /**
     * The industry in which the organization operates.
     */
    industry?:
      | 'agriculture'
      | 'automotive'
      | 'banking'
      | 'construction'
      | 'consumer'
      | 'education'
      | 'electronics'
      | 'energy'
      | 'engineering'
      | 'fast_moving_consumer_goods'
      | 'financial'
      | 'fintech'
      | 'food_and_beverage'
      | 'government'
      | 'healthcare'
      | 'hospitality'
      | 'insurance'
      | 'jewelry'
      | 'legal'
      | 'manufacturing'
      | 'media'
      | 'not_for_profit'
      | 'oil_and_gas'
      | 'online'
      | 'professional_services'
      | 'raw_materials'
      | 'real_estate'
      | 'religion'
      | 'retail'
      | 'technology'
      | 'telecommunications'
      | 'transportation'
      | 'travel'
      | null;

    /**
     * For sole proprietors, this must be a valid US or Canadian mobile phone number to
     * which a verification text message will be sent. (E.164 format)
     */
    mobile_number?: string | null;

    /**
     * An array of regions in which the organization operates.
     */
    regions_of_operation?: Array<
      'africa' | 'asia' | 'australia' | 'europe' | 'latin_america' | 'usa_and_canada'
    > | null;

    /**
     * The legal name of the organization as registered with the IRS or other relevant
     * authorities. For some applications, this will be matched against government
     * records and should include all punctuation and everything else as well.
     */
    registered_name?: string | null;

    /**
     * For publicly traded companies, this is the exchange on which the company's stock
     * is traded.
     */
    stock_exchange?:
      | 'amex'
      | 'amx'
      | 'asx'
      | 'b3'
      | 'bme'
      | 'bse'
      | 'fra'
      | 'icex'
      | 'jpx'
      | 'jse'
      | 'krx'
      | 'lon'
      | 'nasdaq'
      | 'none'
      | 'nyse'
      | 'nse'
      | 'omx'
      | 'other'
      | 'sehk'
      | 'sgx'
      | 'sse'
      | 'sto'
      | 'swx'
      | 'szse'
      | 'tsx'
      | 'twse'
      | 'vse'
      | null;

    /**
     * For publicly traded companies, the ticker symbol for the company's stock
     */
    stock_symbol?: string | null;

    /**
     * The type of organization
     */
    type?:
      | 'co_op'
      | 'government'
      | 'llc'
      | 'non_profit'
      | 'partnership'
      | 'private_corporation'
      | 'public_corporation'
      | 'sole_proprietor'
      | null;

    /**
     * The URL of the website for this organization. The website should be publicly
     * available, clearly reflect the organization's purpose, and the URL should start
     * with `https://`
     */
    website?: string | null;
  }

  export namespace Organization {
    /**
     * The address of the organization's headquarters.
     */
    export interface Address {
      /**
       * The two character ISO 3166 country code. If none is provided, the organization's
       * country code will be used.
       */
      country?: string | null;

      /**
       * The first line of the address, typically the number and street name
       */
      line1?: string | null;

      /**
       * The second line of the address if needed, typically an apartment or suite number
       */
      line2?: string | null;

      /**
       * The city or locality
       */
      locality?: string | null;

      /**
       * The name to which any mail should be addressed. If none is provided, this will
       * default to the organization's registered_name
       */
      name?: string | null;

      /**
       * The postal code
       */
      postal_code?: string | null;

      /**
       * The state or region
       */
      region?: string | null;
    }

    /**
     * An object representing an individual who can be contacted if Surge or our
     * carrier partners have any questions about the business. If you are registering
     * on behalf of your customer, this must be a contact from your customer's company
     * rather than your own. The individual will likely never be contacted unless there
     * are issues with spam.
     */
    export interface Contact {
      /**
       * An email address at which the individual can be reached. Typically an email
       * using the same domain name as the website URL will be preferred (e.g. with a
       * website domain of `https://dtprecisionauto.com`, an email like
       * `dom@dtprecisionauto.com` will be preferred over one like
       * `dom@anothergarage.com` or `dom.toretto@gmail.com`. `dtprecisionauto@gmail.com`
       * would also be acceptable, but not preferred)
       */
      email?: string | null;

      /**
       * The first name (or given name) of the individual
       */
      first_name?: string | null;

      /**
       * The last name (or family name) of the individual
       */
      last_name?: string | null;

      /**
       * A phone number at which the individual can be reached (E.164 format)
       */
      phone_number?: string | null;

      /**
       * The job title of the individual.
       */
      title?: 'ceo' | 'cfo' | 'director' | 'gm' | 'vp' | 'general_counsel' | 'other' | null;

      /**
       * If `other` is provided for the `title` field, this field should be used to
       * provide the title of the individual
       */
      title_other?: string | null;
    }
  }
}

export interface AccountUpdateParams {
  /**
   * The name by which the people this account communicates with know it. If not
   * provided, this will match the name field.
   */
  brand_name?: string;

  /**
   * The name of the account that will be visible for your internal organizational
   * purposes. This will also be the default public-facing brand name unless you also
   * set a `brand_name`, but otherwise the account name will never be displayed
   * anywhere outside of Surge HQ, and may include your ID for the account or
   * anything else that may help you.
   */
  name?: string;

  /**
   * Parameters describing the legal entity on whose behalf the account will be
   * operated.
   */
  organization?: AccountUpdateParams.Organization;

  /**
   * The time zone for the account
   */
  time_zone?: string | null;
}

export namespace AccountUpdateParams {
  /**
   * Parameters describing the legal entity on whose behalf the account will be
   * operated.
   */
  export interface Organization {
    /**
     * The address of the organization's headquarters.
     */
    address?: Organization.Address;

    /**
     * An object representing an individual who can be contacted if Surge or our
     * carrier partners have any questions about the business. If you are registering
     * on behalf of your customer, this must be a contact from your customer's company
     * rather than your own. The individual will likely never be contacted unless there
     * are issues with spam.
     */
    contact?: Organization.Contact | null;

    /**
     * The two character ISO 3166 country code for the country in which the
     * organization is headquartered.
     */
    country?: string | null;

    /**
     * For publicly traded companies, an email for a representative of the company to
     * whom a verification email will be sent. This must be an email on the same domain
     * as the company's website (e.g. with a website domain of
     * `https://dtprecisionauto.com`, the email must use the same
     * `@dtprecisionauto.com`)
     */
    email?: string | null;

    /**
     * The value of the identifier whose type is specified in the identifier_type
     * field. For EIN, can be formatted with or without the hyphen. For CBN, provide 9
     * digits; spaces and hyphens are removed. For canadian_registry_id, provide 2 to
     * 21 characters including any letters, leading zeros, spaces, or hyphens (e.g.
     * BC1234567). For VAT, provide only the numeric portion, between 2 and 20 digits.
     */
    identifier?: string | null;

    /**
     * The type of identifier being provided for the organization. Use "ein" for US
     * organizations, "cbn" for a Canadian Business Number or "canadian_registry_id"
     * for a Canadian corporation number or Registry ID, or "vat" for supported
     * international organizations. For Canadian organizations, prefer the BN if it
     * appears in
     * [Corporations Canada](https://ised-isde.canada.ca/cc/lgcy/fdrlCrpSrch.html) or
     * [Canada's Business Registries](https://ised-isde.canada.ca/cbr-rec/). If neither
     * site shows the BN, use the corporation number or Registry ID from the business
     * listing. If the business is not listed in either registry, email registration
     * documentation to support@surge.app; an additional $11 appeal fee is required to
     * register.
     */
    identifier_type?: 'ein' | 'cbn' | 'canadian_registry_id' | 'vat' | null;

    /**
     * The industry in which the organization operates.
     */
    industry?:
      | 'agriculture'
      | 'automotive'
      | 'banking'
      | 'construction'
      | 'consumer'
      | 'education'
      | 'electronics'
      | 'energy'
      | 'engineering'
      | 'fast_moving_consumer_goods'
      | 'financial'
      | 'fintech'
      | 'food_and_beverage'
      | 'government'
      | 'healthcare'
      | 'hospitality'
      | 'insurance'
      | 'jewelry'
      | 'legal'
      | 'manufacturing'
      | 'media'
      | 'not_for_profit'
      | 'oil_and_gas'
      | 'online'
      | 'professional_services'
      | 'raw_materials'
      | 'real_estate'
      | 'religion'
      | 'retail'
      | 'technology'
      | 'telecommunications'
      | 'transportation'
      | 'travel'
      | null;

    /**
     * For sole proprietors, this must be a valid US or Canadian mobile phone number to
     * which a verification text message will be sent. (E.164 format)
     */
    mobile_number?: string | null;

    /**
     * An array of regions in which the organization operates.
     */
    regions_of_operation?: Array<
      'africa' | 'asia' | 'australia' | 'europe' | 'latin_america' | 'usa_and_canada'
    > | null;

    /**
     * The legal name of the organization as registered with the IRS or other relevant
     * authorities. For some applications, this will be matched against government
     * records and should include all punctuation and everything else as well.
     */
    registered_name?: string | null;

    /**
     * For publicly traded companies, this is the exchange on which the company's stock
     * is traded.
     */
    stock_exchange?:
      | 'amex'
      | 'amx'
      | 'asx'
      | 'b3'
      | 'bme'
      | 'bse'
      | 'fra'
      | 'icex'
      | 'jpx'
      | 'jse'
      | 'krx'
      | 'lon'
      | 'nasdaq'
      | 'none'
      | 'nyse'
      | 'nse'
      | 'omx'
      | 'other'
      | 'sehk'
      | 'sgx'
      | 'sse'
      | 'sto'
      | 'swx'
      | 'szse'
      | 'tsx'
      | 'twse'
      | 'vse'
      | null;

    /**
     * For publicly traded companies, the ticker symbol for the company's stock
     */
    stock_symbol?: string | null;

    /**
     * The type of organization
     */
    type?:
      | 'co_op'
      | 'government'
      | 'llc'
      | 'non_profit'
      | 'partnership'
      | 'private_corporation'
      | 'public_corporation'
      | 'sole_proprietor'
      | null;

    /**
     * The URL of the website for this organization. The website should be publicly
     * available, clearly reflect the organization's purpose, and the URL should start
     * with `https://`
     */
    website?: string | null;
  }

  export namespace Organization {
    /**
     * The address of the organization's headquarters.
     */
    export interface Address {
      /**
       * The two character ISO 3166 country code. If none is provided, the organization's
       * country code will be used.
       */
      country?: string | null;

      /**
       * The first line of the address, typically the number and street name
       */
      line1?: string | null;

      /**
       * The second line of the address if needed, typically an apartment or suite number
       */
      line2?: string | null;

      /**
       * The city or locality
       */
      locality?: string | null;

      /**
       * The name to which any mail should be addressed. If none is provided, this will
       * default to the organization's registered_name
       */
      name?: string | null;

      /**
       * The postal code
       */
      postal_code?: string | null;

      /**
       * The state or region
       */
      region?: string | null;
    }

    /**
     * An object representing an individual who can be contacted if Surge or our
     * carrier partners have any questions about the business. If you are registering
     * on behalf of your customer, this must be a contact from your customer's company
     * rather than your own. The individual will likely never be contacted unless there
     * are issues with spam.
     */
    export interface Contact {
      /**
       * An email address at which the individual can be reached. Typically an email
       * using the same domain name as the website URL will be preferred (e.g. with a
       * website domain of `https://dtprecisionauto.com`, an email like
       * `dom@dtprecisionauto.com` will be preferred over one like
       * `dom@anothergarage.com` or `dom.toretto@gmail.com`. `dtprecisionauto@gmail.com`
       * would also be acceptable, but not preferred)
       */
      email?: string | null;

      /**
       * The first name (or given name) of the individual
       */
      first_name?: string | null;

      /**
       * The last name (or family name) of the individual
       */
      last_name?: string | null;

      /**
       * A phone number at which the individual can be reached (E.164 format)
       */
      phone_number?: string | null;

      /**
       * The job title of the individual.
       */
      title?: 'ceo' | 'cfo' | 'director' | 'gm' | 'vp' | 'general_counsel' | 'other' | null;

      /**
       * If `other` is provided for the `title` field, this field should be used to
       * provide the title of the individual
       */
      title_other?: string | null;
    }
  }
}

export interface AccountListParams extends CursorParams {}

export interface AccountRetrieveStatusParams {
  /**
   * capabilities about which to check the status
   */
  capabilities?: Array<'local_messaging' | 'toll_free_messaging'>;
}

export interface AccountRetrieveUsageParams {
  /**
   * Exclusive end of the window. Must be a whole UTC minute.
   */
  end_time: string;

  /**
   * Inclusive start of the window. Must be a whole UTC minute.
   */
  start_time: string;
}

export declare namespace Accounts {
  export {
    type Account as Account,
    type AccountStatus as AccountStatus,
    type AccountUsage as AccountUsage,
    type Organization as Organization,
    type AccountsCursor as AccountsCursor,
    type AccountCreateParams as AccountCreateParams,
    type AccountUpdateParams as AccountUpdateParams,
    type AccountListParams as AccountListParams,
    type AccountRetrieveStatusParams as AccountRetrieveStatusParams,
    type AccountRetrieveUsageParams as AccountRetrieveUsageParams,
  };
}
