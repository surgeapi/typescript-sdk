// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { Cursor, type CursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Users extends APIResource {
  /**
   * Creates a new User object.
   *
   * @example
   * ```ts
   * const user = await client.users.create(
   *   'acct_01j9a43avnfqzbjfch6pygv1td',
   *   { first_name: 'Brian' },
   * );
   * ```
   */
  create(accountID: string, body: UserCreateParams, options?: RequestOptions): APIPromise<User> {
    return this._client.post(path`/accounts/${accountID}/users`, { body, ...options });
  }

  /**
   * Retrieves a User object.
   *
   * @example
   * ```ts
   * const user = await client.users.retrieve(
   *   'usr_01j9dwavghe1ttppewekjjkfrx',
   * );
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<User> {
    return this._client.get(path`/users/${id}`, options);
  }

  /**
   * Updates an existing User object.
   *
   * This endpoint validates every submitted `photo_url`, including a URL already
   * stored on the user. Omit `photo_url` to keep the current avatar when you update
   * other fields. Send `null` to clear it.
   *
   * @example
   * ```ts
   * const user = await client.users.update(
   *   'usr_01j9dwavghe1ttppewekjjkfrx',
   *   { first_name: 'Brian' },
   * );
   * ```
   */
  update(id: string, body: UserUpdateParams, options?: RequestOptions): APIPromise<User> {
    return this._client.patch(path`/users/${id}`, { body, ...options });
  }

  /**
   * List all users for an account with cursor-based pagination.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const user of client.users.list(
   *   'acct_01j9a43avnfqzbjfch6pygv1td',
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    accountID: string,
    query: UserListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<UsersCursor, User> {
    return this._client.getAPIList(path`/accounts/${accountID}/users`, Cursor<User>, { query, ...options });
  }

  /**
   * Deletes a user.
   *
   * Once a user has been deleted, they will no longer be permitted to access any of
   * the embedded components. Attempting to access a deleted user will return a 404
   * Not Found error.
   *
   * @example
   * ```ts
   * const user = await client.users.delete(
   *   'usr_01j9dwavghe1ttppewekjjkfrx',
   * );
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<User> {
    return this._client.delete(path`/users/${id}`, options);
  }

  /**
   * Provides a mechanism for having Surge create a signed token for embeds instead
   * of signing with your own signing key.
   *
   * @example
   * ```ts
   * const userTokenResponse = await client.users.createToken(
   *   'usr_01jymgdfrpec2asc5m0z3a6fr9',
   * );
   * ```
   */
  createToken(
    userID: string,
    body: UserCreateTokenParams,
    options?: RequestOptions,
  ): APIPromise<UserTokenResponse> {
    return this._client.post(path`/users/${userID}/tokens`, { body, ...options });
  }
}

export type UsersCursor = Cursor<User>;

/**
 * A user of the app
 */
export interface User {
  /**
   * The user's first name.
   */
  first_name: string;

  /**
   * Unique identifier for the object.
   */
  id?: string;

  /**
   * The user's last name.
   */
  last_name?: string;

  /**
   * Set of key-value pairs that will be stored with the object.
   */
  metadata?: { [key: string]: string };

  /**
   * URL of a photo to be used as the user's avatar.
   */
  photo_url?: string | null;
}

/**
 * Response when token has been created successfully
 */
export interface UserTokenResponse {
  /**
   * The created token.
   */
  token?: string;
}

export interface UserCreateParams {
  /**
   * The user's first name.
   */
  first_name: string;

  /**
   * The user's last name.
   */
  last_name?: string;

  /**
   * Set of key-value pairs that will be stored with the object.
   */
  metadata?: { [key: string]: string };

  /**
   * HTTPS URL on port 443 with a public host and no credentials. Set to null to
   * clear the user's avatar.
   */
  photo_url?: string | null;
}

export interface UserUpdateParams {
  /**
   * The user's first name.
   */
  first_name: string;

  /**
   * The user's last name.
   */
  last_name?: string;

  /**
   * Set of key-value pairs that will be stored with the object.
   */
  metadata?: { [key: string]: string };

  /**
   * HTTPS URL on port 443 with a public host and no credentials. Set to null to
   * clear the user's avatar.
   */
  photo_url?: string | null;
}

export interface UserListParams extends CursorParams {}

export interface UserCreateTokenParams {
  /**
   * For how many seconds the token should be accepted. Defaults to 15 minutes.
   */
  duration_seconds?: number;

  /**
   * Restrict the token to viewing embedded conversations and unread counts. Sending
   * messages, changing read state, editing contacts, and calling are disabled.
   * Defaults to false. Preserve this value when refreshing the token; changing
   * access mode requires reloading the embed.
   */
  read_only?: boolean;
}

export declare namespace Users {
  export {
    type User as User,
    type UserTokenResponse as UserTokenResponse,
    type UsersCursor as UsersCursor,
    type UserCreateParams as UserCreateParams,
    type UserUpdateParams as UserUpdateParams,
    type UserListParams as UserListParams,
    type UserCreateTokenParams as UserCreateTokenParams,
  };
}
