// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as ContactsAPI from './contacts';
import { APIPromise } from '../core/api-promise';
import { Cursor, type CursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Messages extends APIResource {
  /**
   * Creates and enqueues a new message to be sent.
   *
   * Messages are always sent asynchronously. When you hit this endpoint, the message
   * will be created within Surge's system and enqueued for sending, and then the id
   * for the new message will be returned. When the message is actually sent, a
   * `message.sent` webhook event will be triggered and sent to any webhook endpoints
   * that you have subscribed to this event type. Then a `message.delivered` webhook
   * event will be triggered when the carrier sends us a delivery receipt.
   *
   * By default all messages will be sent immediately. If you would like to schedule
   * sending for some time up to 60 days in the future, you can do that by providing
   * a value for the `send_at` field. This should be formatted as an ISO8601 datetime
   * like `2028-10-14T18:06:00Z`.
   *
   * You must include either a `body` or `attachments` field (or both) in the request
   * body. The `body` field should contain the text of the message you want to send,
   * and the `attachments` field should be an array of objects with a `url` field
   * pointing to the file you want to attach. Surge will download these files and
   * send them as attachments in the message.
   *
   * You can provide either a `conversation` object or a `to` field to specify the
   * intended recipient of the message, but an error will be returned if both fields
   * are provided. Similarly the `from` field cannot be used together with the
   * `conversation` field, and `conversation.phone_number` should be specified
   * instead.
   *
   * Optionally, you can pass a `settings` object to override account-level settings
   * for this message. Currently the only supported setting is `link_shortening`,
   * which accepts `"enabled"` or `"disabled"`.
   *
   * @example
   * ```ts
   * const message = await client.messages.create(
   *   'acct_01j9a43avnfqzbjfch6pygv1td',
   *   {
   *     conversation: {
   *       contact: { phone_number: '+18015551234' },
   *     },
   *   },
   * );
   * ```
   */
  create(accountID: string, body: MessageCreateParams, options?: RequestOptions): APIPromise<Message> {
    return this._client.post(path`/accounts/${accountID}/messages`, { body, ...options });
  }

  /**
   * Retrieves a Message object.
   *
   * @example
   * ```ts
   * const message = await client.messages.retrieve(
   *   'msg_01j9e0m1m6fc38gsv2vkfqgzz2',
   * );
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<Message> {
    return this._client.get(path`/messages/${id}`, options);
  }

  /**
   * List all messages for an account with cursor-based pagination.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const message of client.messages.list(
   *   'acct_01j9a43avnfqzbjfch6pygv1td',
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    accountID: string,
    query: MessageListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<MessagesCursor, Message> {
    return this._client.getAPIList(path`/accounts/${accountID}/messages`, Cursor<Message>, {
      query,
      ...options,
    });
  }
}

export type MessagesCursor = Cursor<Message>;

/**
 * A Message is a communication sent to a Contact.
 */
export interface Message {
  /**
   * When the message was added to the conversation, in ISO8601 UTC format. Null for
   * scheduled messages until they are created. For imported messages, this is the
   * original creation time.
   */
  created_at: string | null;

  /**
   * Unique identifier for the object.
   */
  id?: string;

  attachments?: Array<Message.Attachment>;

  /**
   * The ID of the blast this message belongs to, if any. This can be used to
   * attribute messages back to a specific blast.
   */
  blast_id?: string | null;

  /**
   * The message body.
   */
  body?: string | null;

  /**
   * A conversation with a Contact
   */
  conversation?: Message.Conversation;

  /**
   * The reason the message failed, or null if no failure reason is set.
   */
  failure_reason?: string | null;

  /**
   * Set of key-value pairs that will be stored with the object.
   */
  metadata?: { [key: string]: string };

  /**
   * The current status of the message.
   */
  status?: 'pending' | 'received' | 'sent' | 'delivered' | 'failed';
}

export namespace Message {
  /**
   * An Attachment is a file that can be sent with a message.
   */
  export interface Attachment {
    /**
     * Unique identifier for the object.
     */
    id?: string;

    /**
     * The type of attachment.
     */
    type?: 'file' | 'image' | 'link' | 'contact' | 'video';

    /**
     * The URL of the attachment.
     */
    url?: string;
  }

  /**
   * A conversation with a Contact
   */
  export interface Conversation {
    /**
     * Unique identifier for the object.
     */
    id: string;

    /**
     * A contact who has consented to receive messages
     */
    contact: ContactsAPI.Contact;

    /**
     * This is the phone number tied to the Surge account.
     */
    phone_number?: Conversation.PhoneNumber;
  }

  export namespace Conversation {
    /**
     * This is the phone number tied to the Surge account.
     */
    export interface PhoneNumber {
      /**
       * Unique identifier for the phone number
       */
      id: string;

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
       * Whether the phone number is alphanumeric, demo, local, short code, or toll-free
       */
      type: 'alphanumeric' | 'demo' | 'local' | 'short_code' | 'toll_free';
    }
  }
}

export type MessageCreateParams =
  | MessageCreateParams.MessageParamsWithConversation
  | MessageCreateParams.SimpleMessageParams;

export declare namespace MessageCreateParams {
  export interface MessageParamsWithConversation {
    /**
     * Params for selecting or creating a new conversation. Either the id or the
     * Contact must be given.
     */
    conversation: MessageParamsWithConversation.Conversation;

    attachments?: Array<MessageParamsWithConversation.Attachment>;

    /**
     * The message body.
     */
    body?: string;

    /**
     * Set of key-value pairs that will be stored with the object.
     */
    metadata?: { [key: string]: string };

    /**
     * An optional datetime for scheduling message up to a couple of months in the
     * future.
     */
    send_at?: string;

    /**
     * Per-message setting overrides.
     */
    settings?: MessageParamsWithConversation.Settings;
  }

  export namespace MessageParamsWithConversation {
    /**
     * Params for selecting or creating a new conversation. Either the id or the
     * Contact must be given.
     */
    export interface Conversation {
      /**
       * Parameters for creating a contact
       */
      contact: Conversation.Contact;

      /**
       * The phone number from which to send the message. This can be either the phone
       * number in E.164 format or a Surge phone number id.
       */
      phone_number?: string;
    }

    export namespace Conversation {
      /**
       * Parameters for creating a contact
       */
      export interface Contact {
        /**
         * The contact's phone number in E.164 format.
         */
        phone_number: string;

        /**
         * The contact's email address.
         */
        email?: string;

        /**
         * The contact's first name.
         */
        first_name?: string;

        /**
         * The contact's last name.
         */
        last_name?: string;

        /**
         * Set of key-value pairs that will be stored with the object.
         */
        metadata?: { [key: string]: string };

        /**
         * Whether outbound messaging should be manually disabled for the contact.
         */
        outbound_disabled?: boolean;
      }
    }

    /**
     * Params for creating an attachment
     */
    export interface Attachment {
      /**
       * The URL of the attachment.
       */
      url: string;
    }

    /**
     * Per-message setting overrides.
     */
    export interface Settings {
      /**
       * Override link shortening for this message.
       */
      link_shortening?: 'enabled' | 'disabled';
    }
  }

  export interface SimpleMessageParams {
    /**
     * The recipient's phone number in E.164 format. Cannot be used together with
     * 'conversation'.
     */
    to: string;

    attachments?: Array<SimpleMessageParams.Attachment>;

    /**
     * The message body.
     */
    body?: string;

    /**
     * The sender's phone number in E.164 format or phone number ID. If omitted, uses
     * the account's default phone number. Cannot be used together with 'conversation'.
     */
    from?: string;

    /**
     * Set of key-value pairs that will be stored with the object.
     */
    metadata?: { [key: string]: string };

    /**
     * An optional datetime for scheduling message up to a couple of months in the
     * future.
     */
    send_at?: string;

    /**
     * Per-message setting overrides.
     */
    settings?: SimpleMessageParams.Settings;
  }

  export namespace SimpleMessageParams {
    /**
     * Params for creating an attachment
     */
    export interface Attachment {
      /**
       * The URL of the attachment.
       */
      url: string;
    }

    /**
     * Per-message setting overrides.
     */
    export interface Settings {
      /**
       * Override link shortening for this message.
       */
      link_shortening?: 'enabled' | 'disabled';
    }
  }
}

export interface MessageListParams extends CursorParams {}

export declare namespace Messages {
  export {
    type Message as Message,
    type MessagesCursor as MessagesCursor,
    type MessageCreateParams as MessageCreateParams,
    type MessageListParams as MessageListParams,
  };
}
