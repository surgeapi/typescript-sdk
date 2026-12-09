// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { Cursor, type CursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class PhoneNumbers extends APIResource {
  /**
   * Retrieves a PhoneNumber object.
   *
   * @example
   * ```ts
   * const phoneNumber = await client.phoneNumbers.retrieve(
   *   'pn_01jsjwe4d9fx3tpymgtg958d9w',
   * );
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<PhoneNumber> {
    return this._client.get(path`/phone_numbers/${id}`, options);
  }

  /**
   * Updates a phone number's details.
   *
   * @example
   * ```ts
   * const phoneNumber = await client.phoneNumbers.update(
   *   'pn_01jsjwe4d9fx3tpymgtg958d9w',
   * );
   * ```
   */
  update(id: string, body: PhoneNumberUpdateParams, options?: RequestOptions): APIPromise<PhoneNumber> {
    return this._client.patch(path`/phone_numbers/${id}`, { body, ...options });
  }

  /**
   * List all phone numbers for an account with cursor-based pagination.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const phoneNumber of client.phoneNumbers.list(
   *   'acct_01j9a43avnfqzbjfch6pygv1td',
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    accountID: string,
    query: PhoneNumberListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<PhoneNumbersCursor, PhoneNumber> {
    return this._client.getAPIList(path`/accounts/${accountID}/phone_numbers`, Cursor<PhoneNumber>, {
      query,
      ...options,
    });
  }

  /**
   * Browse purchasable phone numbers from Surge inventory before buying.
   *
   * Use country=AU to browse Australian mobile numbers with an approved Australia
   * registration.
   *
   * Pagination cursors are always null for now.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const phoneNumberListAvailableNumbersResponse of client.phoneNumbers.listAvailableNumbers(
   *   'acct_01j9a43avnfqzbjfch6pygv1td',
   * )) {
   *   // ...
   * }
   * ```
   */
  listAvailableNumbers(
    accountID: string,
    query: PhoneNumberListAvailableNumbersParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<PhoneNumberListAvailableNumbersResponsesCursor, PhoneNumberListAvailableNumbersResponse> {
    return this._client.getAPIList(
      path`/accounts/${accountID}/available_phone_numbers`,
      Cursor<PhoneNumberListAvailableNumbersResponse>,
      { query, ...options },
    );
  }

  /**
   * Purchase a new phone number for the account. You can specify an exact phone
   * number, search criteria, or let the system select a random number.
   *
   * When `phone_number` is provided, all other search parameters are ignored.
   *
   * @example
   * ```ts
   * const phoneNumber = await client.phoneNumbers.purchase(
   *   'acct_01j9a43avnfqzbjfch6pygv1td',
   * );
   * ```
   */
  purchase(
    accountID: string,
    body: PhoneNumberPurchaseParams,
    options?: RequestOptions,
  ): APIPromise<PhoneNumber> {
    return this._client.post(path`/accounts/${accountID}/phone_numbers`, { body, ...options });
  }

  /**
   * Releases a phone number from the account.
   *
   * @example
   * ```ts
   * const phoneNumber = await client.phoneNumbers.release(
   *   'pn_01j9a43avnfqzbjfch6pygv1td',
   * );
   * ```
   */
  release(id: string, options?: RequestOptions): APIPromise<PhoneNumber> {
    return this._client.delete(path`/phone_numbers/${id}`, options);
  }
}

export type PhoneNumbersCursor = Cursor<PhoneNumber>;

export type PhoneNumberListAvailableNumbersResponsesCursor = Cursor<PhoneNumberListAvailableNumbersResponse>;

/**
 * A phone number that can be used to send and receive messages and calls
 */
export interface PhoneNumber {
  /**
   * Unique identifier for the phone number
   */
  id: string;

  /**
   * Campaign attachment details for a domestic local phone number
   */
  campaign: PhoneNumber.Campaign | null;

  /**
   * @deprecated Use `campaign.id` instead.
   */
  campaign_id: string | null;

  /**
   * Set of key-value pairs that will be stored with the object.
   */
  metadata: { [key: string]: string };

  /**
   * A human-readable name for the phone number
   */
  name: string | null;

  /**
   * The sender address: an E.164 phone number, a short code, or an alphanumeric
   * sender ID.
   */
  number: string;

  /**
   * Whether the phone number is alphanumeric, local, short code, or toll-free
   */
  type: 'alphanumeric' | 'local' | 'short_code' | 'toll_free';

  /**
   * In phone number API responses, the outbound caller ID name registration ID
   * (`cin_...`), or null if unassigned.
   */
  caller_id_name_id?: string | null;
}

export namespace PhoneNumber {
  /**
   * Campaign attachment details for a domestic local phone number
   */
  export interface Campaign {
    /**
     * The unique identifier of the campaign this phone number is attached to
     */
    id: string;

    /**
     * The current campaign attachment status for this phone number.
     */
    attachment_status: 'attached' | 'attachment_pending' | 'detached' | 'detachment_pending';
  }
}

/**
 * A phone number available for purchase from Surge inventory
 */
export interface PhoneNumberListAvailableNumbersResponse {
  /**
   * ISO country code for the phone number
   */
  country: 'US' | 'CA' | 'AU';

  /**
   * The phone number in E.164 format
   */
  number: string;

  /**
   * The inventory type of the available phone number. Purchased Australian mobile
   * numbers use the local type.
   */
  type: 'local' | 'toll_free' | 'mobile';
}

export interface PhoneNumberUpdateParams {
  /**
   * The outbound caller ID name registration ID (`cin_...`) from the same account.
   * Use null to clear the assignment. Assignment requires an eligible US local
   * number that is active, fully provisioned, and unreleased.
   */
  caller_id_name_id?: string | null;

  /**
   * Campaign ID to attach this number to (`cpn_...`).
   */
  campaign_id?: string;

  /**
   * Set of key-value pairs that will be stored with the object.
   */
  metadata?: { [key: string]: string };

  /**
   * A human-readable name for the phone number.
   */
  name?: string;
}

export interface PhoneNumberListParams extends CursorParams {}

export interface PhoneNumberListAvailableNumbersParams extends CursorParams {
  /**
   * Filter by 3-digit area code for US and Canadian numbers.
   */
  area_code?: string;

  /**
   * ISO country code to search in.
   */
  country?: 'US' | 'CA' | 'AU';

  /**
   * Number type to search for. For US and Canada, specify local or toll_free, or
   * supply an area code to infer the type. Defaults to mobile for AU.
   */
  type?: 'local' | 'toll_free' | 'mobile';
}

export interface PhoneNumberPurchaseParams {
  /**
   * The desired area code for this phone number. If provided without type, the type
   * will be inferred.
   */
  area_code?: string;

  /**
   * ISO country code for inventory. AU requires an approved Australia registration
   * and searches mobile numbers only.
   */
  country?: 'US' | 'CA' | 'AU';

  /**
   * Latitude to search for nearby phone numbers. Must be used with longitude. If
   * provided without type, type will be inferred as 'local'.
   */
  latitude?: number;

  /**
   * Longitude to search for nearby phone numbers. Must be used with latitude. If
   * provided without type, type will be inferred as 'local'.
   */
  longitude?: number;

  /**
   * Set of key-value pairs that will be stored with the object.
   */
  metadata?: { [key: string]: string };

  /**
   * A human-readable name for the phone number. If not provided, defaults to the
   * formatted phone number.
   */
  name?: string;

  /**
   * The exact phone number to purchase in E.164 format. When provided, all other
   * search parameters are ignored.
   */
  phone_number?: string;

  /**
   * Number type to search for. Defaults to mobile for AU. For US and Canada, the
   * type can be inferred from area_code or latitude and longitude.
   */
  type?: 'local' | 'toll_free' | 'mobile';
}

export declare namespace PhoneNumbers {
  export {
    type PhoneNumber as PhoneNumber,
    type PhoneNumberListAvailableNumbersResponse as PhoneNumberListAvailableNumbersResponse,
    type PhoneNumbersCursor as PhoneNumbersCursor,
    type PhoneNumberListAvailableNumbersResponsesCursor as PhoneNumberListAvailableNumbersResponsesCursor,
    type PhoneNumberUpdateParams as PhoneNumberUpdateParams,
    type PhoneNumberListParams as PhoneNumberListParams,
    type PhoneNumberListAvailableNumbersParams as PhoneNumberListAvailableNumbersParams,
    type PhoneNumberPurchaseParams as PhoneNumberPurchaseParams,
  };
}
