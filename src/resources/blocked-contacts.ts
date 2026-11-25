// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { Cursor, type CursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class BlockedContacts extends APIResource {
  /**
   * Blocks incoming calls handled by Surge and incoming SMS/MMS from a phone number
   * across the account. Direct SIP-trunk and AI-agent SIP calls are not currently
   * filtered. Phone numbers are normalized to E.164. Short codes and alphanumeric
   * sender IDs are not supported.
   *
   * Blocks are independent of regular contacts and outbound messaging consent.
   * Repeated requests return the existing block without changing its reason or
   * creation time.
   *
   * Blocked messages do not trigger ordinary inbox activity or message.received
   * webhooks. They retain a metadata-only receipt and count toward normal inbound
   * messaging usage. Consent keywords such as STOP and START still update messaging
   * consent and retain their keyword replies and contact.opted_in/contact.opted_out
   * webhooks.
   *
   * Blocked calls remain in call history and emit call.ended with status blocked and
   * duration zero. These calls contribute zero billable minutes.
   *
   * @example
   * ```ts
   * const blockedContact = await client.blockedContacts.create(
   *   'account_id',
   *   { phone_number: '+18015551234' },
   * );
   * ```
   */
  create(
    accountID: string,
    body: BlockedContactCreateParams,
    options?: RequestOptions,
  ): APIPromise<BlockedContact> {
    return this._client.post(path`/accounts/${accountID}/blocked_contacts`, { body, ...options });
  }

  /**
   * Lists the account's blocked contacts, newest first, with cursor-based
   * pagination.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const blockedContact of client.blockedContacts.list(
   *   'account_id',
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    accountID: string,
    query: BlockedContactListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<BlockedContactsCursor, BlockedContact> {
    return this._client.getAPIList(path`/accounts/${accountID}/blocked_contacts`, Cursor<BlockedContact>, {
      query,
      ...options,
    });
  }

  /**
   * Removes the block without changing contacts, message history, or messaging
   * consent.
   *
   * @example
   * ```ts
   * const blockedContact = await client.blockedContacts.delete(
   *   'id',
   * );
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<BlockedContact> {
    return this._client.delete(path`/blocked_contacts/${id}`, options);
  }
}

export type BlockedContactsCursor = Cursor<BlockedContact>;

/**
 * An account-level block on incoming communication from a phone number.
 */
export interface BlockedContact {
  /**
   * Unique identifier for the block.
   */
  id: string;

  /**
   * When the block was created.
   */
  created_at: string;

  /**
   * The blocked phone number in E.164 format.
   */
  phone_number: string;

  /**
   * An optional explanation for the block.
   */
  reason: string | null;
}

export interface BlockedContactCreateParams {
  /**
   * The phone number to block. Stored in normalized E.164 format.
   */
  phone_number: string;

  /**
   * An optional explanation for the block.
   */
  reason?: string | null;
}

export interface BlockedContactListParams extends CursorParams {}

export declare namespace BlockedContacts {
  export {
    type BlockedContact as BlockedContact,
    type BlockedContactsCursor as BlockedContactsCursor,
    type BlockedContactCreateParams as BlockedContactCreateParams,
    type BlockedContactListParams as BlockedContactListParams,
  };
}
