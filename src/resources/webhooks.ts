// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as ContactsAPI from './contacts';
import * as MessagesAPI from './messages';
import * as PhoneNumbersAPI from './phone-numbers';
import { Webhook } from 'standardwebhooks';

export class Webhooks extends APIResource {
  unwrap(
    body: string,
    { headers, key }: { headers: Record<string, string>; key?: string },
  ): UnwrapWebhookEvent {
    if (headers !== undefined) {
      const keyStr: string | null = key === undefined ? this._client.webhookSigningSecret : key;
      if (keyStr === null) throw new Error('Webhook key must not be null in order to unwrap');
      const wh = new Webhook(keyStr);
      wh.verify(body, headers);
    }
    return JSON.parse(body) as UnwrapWebhookEvent;
  }
}

export interface CallEndedWebhookEvent {
  /**
   * The ID of the account in which this event occurred
   */
  account_id: string;

  /**
   * The data associated with the event
   */
  data: CallEndedWebhookEvent.Data;

  /**
   * The timestamp when this event occurred, in ISO8601 format
   */
  timestamp: string;

  /**
   * The type of the event. Always `call.ended` for this event.
   */
  type: 'call.ended';
}

export namespace CallEndedWebhookEvent {
  /**
   * The data associated with the event
   */
  export interface Data {
    /**
     * The unique identifier for the call
     */
    id: string;

    /**
     * A contact who has consented to receive messages
     */
    contact: ContactsAPI.Contact;

    /**
     * The duration of the call in seconds
     */
    duration: number;

    /**
     * When the call was initiated
     */
    initiated_at: string;

    /**
     * The status of the call. `blocked` means the account's blocked contacts list
     * rejected the caller before answering, with zero duration and zero billable
     * minutes. For inbound embedded-phone calls, `no_answer` means no embedded user
     * answered, even if the caller reached voicemail.
     */
    status:
      | 'blocked'
      | 'busy'
      | 'canceled'
      | 'completed'
      | 'failed'
      | 'in_progress'
      | 'missed'
      | 'no_answer'
      | 'queued'
      | 'ringing';

    /**
     * The E.164 phone number of the caller
     */
    from?: string | null;

    /**
     * The Surge phone number ID (e.g. pn\_...)
     */
    phone_number_id?: string | null;

    /**
     * The E.164 phone number of the callee
     */
    to?: string | null;
  }
}

export interface CallFlowEventCreatedWebhookEvent {
  /**
   * The ID of the account in which this event occurred
   */
  account_id: string;

  /**
   * The data associated with the event
   */
  data: CallFlowEventCreatedWebhookEvent.Data;

  /**
   * The timestamp when this event occurred, in ISO8601 format
   */
  timestamp: string;

  /**
   * The type of the event. Always `call_flow_event.created` for this event.
   */
  type: 'call_flow_event.created';
}

export namespace CallFlowEventCreatedWebhookEvent {
  /**
   * The data associated with the event
   */
  export interface Data {
    /**
     * The inbound call that reached the node
     */
    call: Data.Call;

    /**
     * The published call flow version used for this call
     */
    call_flow: Data.CallFlow;

    /**
     * The latest matched gather result for each IVR node, keyed by node ID
     */
    inputs: { [key: string]: Data.Inputs };

    /**
     * Metadata configured on the node, or an empty object
     */
    metadata: { [key: string]: string | number | boolean | null };

    /**
     * The event name configured on the node
     */
    name: string;
  }

  export namespace Data {
    /**
     * The inbound call that reached the node
     */
    export interface Call {
      /**
       * The unique identifier for the call
       */
      id: string;

      contact: Call.Contact;

      /**
       * The caller's E.164 number
       */
      from: string | null;

      initiated_at: string;

      /**
       * The Surge phone number ID
       */
      phone_number_id: string | null;

      /**
       * The Surge number called
       */
      to: string | null;
    }

    export namespace Call {
      export interface Contact {
        id: string;

        email: string | null;

        first_name: string | null;

        last_name: string | null;

        metadata: { [key: string]: unknown };

        phone_number: string;
      }
    }

    /**
     * The published call flow version used for this call
     */
    export interface CallFlow {
      /**
       * The call flow ID
       */
      id: string;

      version: number;
    }

    export interface Inputs {
      /**
       * Digits entered by the caller
       */
      digits: string | null;

      /**
       * Matched option key
       */
      option: string | null;

      /**
       * Recognized speech
       */
      speech: string | null;
    }
  }
}

export interface CallerIDNameApprovedWebhookEvent {
  /**
   * The ID of the account in which this event occurred
   */
  account_id: string;

  /**
   * The data associated with the event
   */
  data: CallerIDNameApprovedWebhookEvent.Data;

  /**
   * The timestamp when this event occurred, in ISO8601 format
   */
  timestamp: string;

  /**
   * The type of the event. Always `caller_id_name.approved` for this event.
   */
  type: 'caller_id_name.approved';
}

export namespace CallerIDNameApprovedWebhookEvent {
  /**
   * The data associated with the event
   */
  export interface Data {
    /**
     * The caller ID name registration ID
     */
    id: string;

    /**
     * The registered caller ID name
     */
    display_name: string;

    /**
     * The registration status. Always `approved` for this event.
     */
    status: 'approved';
  }
}

export interface CallerIDNameRejectedWebhookEvent {
  /**
   * The ID of the account in which this event occurred
   */
  account_id: string;

  /**
   * The data associated with the event
   */
  data: CallerIDNameRejectedWebhookEvent.Data;

  /**
   * The timestamp when this event occurred, in ISO8601 format
   */
  timestamp: string;

  /**
   * The type of the event. Always `caller_id_name.rejected` for this event.
   */
  type: 'caller_id_name.rejected';
}

export namespace CallerIDNameRejectedWebhookEvent {
  /**
   * The data associated with the event
   */
  export interface Data {
    /**
     * The caller ID name registration ID
     */
    id: string;

    /**
     * The registered caller ID name
     */
    display_name: string;

    /**
     * The registration status. Always `rejected` for this event.
     */
    status: 'rejected';
  }
}

export interface CallerIDNameSubmittedWebhookEvent {
  /**
   * The ID of the account in which this event occurred
   */
  account_id: string;

  /**
   * The data associated with the event
   */
  data: CallerIDNameSubmittedWebhookEvent.Data;

  /**
   * The timestamp when this event occurred, in ISO8601 format
   */
  timestamp: string;

  /**
   * The type of the event. Always `caller_id_name.submitted` for this event.
   */
  type: 'caller_id_name.submitted';
}

export namespace CallerIDNameSubmittedWebhookEvent {
  /**
   * The data associated with the event
   */
  export interface Data {
    /**
     * The caller ID name registration ID
     */
    id: string;

    /**
     * The registered caller ID name
     */
    display_name: string;

    /**
     * The registration status. Always `in_review` for this event.
     */
    status: 'in_review';
  }
}

export interface CampaignApprovedWebhookEvent {
  /**
   * The ID of the account in which this event occurred
   */
  account_id: string;

  /**
   * The data associated with the event
   */
  data: CampaignApprovedWebhookEvent.Data;

  /**
   * The timestamp when this event occurred, in ISO8601 format
   */
  timestamp: string;

  /**
   * The type of the event. Always `campaign.approved` for this event.
   */
  type: 'campaign.approved';
}

export namespace CampaignApprovedWebhookEvent {
  /**
   * The data associated with the event
   */
  export interface Data {
    /**
     * The unique identifier for the campaign
     */
    id: string;

    /**
     * The ID of the account that owns this campaign
     */
    account_id: string;

    /**
     * The status of the campaign. Will always be `active` for this event.
     */
    status: 'active';
  }
}

export interface CampaignRejectedWebhookEvent {
  /**
   * The ID of the account in which this event occurred
   */
  account_id: string;

  /**
   * The data associated with the event
   */
  data: CampaignRejectedWebhookEvent.Data;

  /**
   * The timestamp when this event occurred, in ISO8601 format
   */
  timestamp: string;

  /**
   * The type of the event. Always `campaign.rejected` for this event.
   */
  type: 'campaign.rejected';
}

export namespace CampaignRejectedWebhookEvent {
  /**
   * The data associated with the event
   */
  export interface Data {
    /**
     * The unique identifier for the campaign
     */
    id: string;

    /**
     * Customer-visible field-level registration feedback. Rejection events may include
     * non-blocking warnings alongside changes-needed items.
     */
    feedback: Array<Data.Feedback>;

    /**
     * The public campaign status. Always `rejected` for this event.
     */
    status: 'rejected';
  }

  export namespace Data {
    export interface Feedback {
      /**
       * The stable registration field key
       */
      field: string;

      /**
       * Actionable review feedback
       */
      message: string;

      /**
       * Whether the feedback blocks registration or is a non-blocking warning
       */
      outcome: 'changes_needed' | 'warning';

      /**
       * A suggested replacement value, or null when none is suggested
       */
      suggested_value: string | null;
    }
  }
}

export interface CampaignSubmittedWebhookEvent {
  /**
   * The ID of the account in which this event occurred
   */
  account_id: string;

  /**
   * The data associated with the event
   */
  data: CampaignSubmittedWebhookEvent.Data;

  /**
   * The timestamp when this event occurred, in ISO8601 format
   */
  timestamp: string;

  /**
   * The type of the event. Always `campaign.submitted` for this event.
   */
  type: 'campaign.submitted';
}

export namespace CampaignSubmittedWebhookEvent {
  /**
   * The data associated with the event
   */
  export interface Data {
    /**
     * The unique identifier for the campaign
     */
    id: string;

    /**
     * The public campaign status. Always `in_review` for this event.
     */
    status: 'in_review';
  }
}

export interface CampaignWarningWebhookEvent {
  /**
   * The ID of the account in which this event occurred
   */
  account_id: string;

  /**
   * The data associated with the event
   */
  data: CampaignWarningWebhookEvent.Data;

  /**
   * The timestamp when this event occurred, in ISO8601 format
   */
  timestamp: string;

  /**
   * The type of the event. Always `campaign.warning` for this event.
   */
  type: 'campaign.warning';
}

export namespace CampaignWarningWebhookEvent {
  /**
   * The data associated with the event
   */
  export interface Data {
    /**
     * The unique identifier for the campaign
     */
    id: string;

    /**
     * Customer-visible field-level registration feedback. Rejection events may include
     * non-blocking warnings alongside changes-needed items.
     */
    feedback: Array<Data.Feedback>;

    /**
     * The public campaign status. Always `in_review` for this event.
     */
    status: 'in_review';
  }

  export namespace Data {
    export interface Feedback {
      /**
       * The stable registration field key
       */
      field: string;

      /**
       * Actionable review feedback
       */
      message: string;

      /**
       * Whether the feedback blocks registration or is a non-blocking warning
       */
      outcome: 'warning';

      /**
       * A suggested replacement value, or null when none is suggested
       */
      suggested_value: string | null;
    }
  }
}

export interface ContactOptedInWebhookEvent {
  /**
   * The ID of the account in which this event occurred
   */
  account_id: string;

  /**
   * The data associated with the event
   */
  data: ContactOptedInWebhookEvent.Data;

  /**
   * The timestamp when this event occurred, in ISO8601 format
   */
  timestamp: string;

  /**
   * The type of the event. Always `contact.opted_in` for this event.
   */
  type: 'contact.opted_in';
}

export namespace ContactOptedInWebhookEvent {
  /**
   * The data associated with the event
   */
  export interface Data {
    /**
     * The unique identifier for the contact
     */
    id: string;
  }
}

export interface ContactOptedOutWebhookEvent {
  /**
   * The ID of the account in which this event occurred
   */
  account_id: string;

  /**
   * The data associated with the event
   */
  data: ContactOptedOutWebhookEvent.Data;

  /**
   * The timestamp when this event occurred, in ISO8601 format
   */
  timestamp: string;

  /**
   * The type of the event. Always `contact.opted_out` for this event.
   */
  type: 'contact.opted_out';
}

export namespace ContactOptedOutWebhookEvent {
  /**
   * The data associated with the event
   */
  export interface Data {
    /**
     * The unique identifier for the contact
     */
    id: string;
  }
}

export interface ConversationCreatedWebhookEvent {
  /**
   * The ID of the account in which this event occurred
   */
  account_id: string;

  /**
   * The data associated with the event
   */
  data: ConversationCreatedWebhookEvent.Data;

  /**
   * The timestamp when this event occurred, in ISO8601 format
   */
  timestamp: string;

  /**
   * The type of the event. Always `conversation.created` for this event.
   */
  type: 'conversation.created';
}

export namespace ConversationCreatedWebhookEvent {
  /**
   * The data associated with the event
   */
  export interface Data {
    /**
     * The unique identifier for the conversation
     */
    id: string;

    /**
     * A contact who has consented to receive messages
     */
    contact: ContactsAPI.Contact;

    /**
     * A phone number that can be used to send and receive messages and calls
     */
    phone_number: PhoneNumbersAPI.PhoneNumber;
  }
}

export interface LinkFollowedWebhookEvent {
  /**
   * The ID of the account in which this event occurred
   */
  account_id: string;

  /**
   * The data associated with the event
   */
  data: LinkFollowedWebhookEvent.Data;

  /**
   * The timestamp when this event occurred, in ISO8601 format
   */
  timestamp: string;

  /**
   * The type of the event. Always `link.followed` for this event.
   */
  type: 'link.followed';
}

export namespace LinkFollowedWebhookEvent {
  /**
   * The data associated with the event
   */
  export interface Data {
    /**
     * The unique identifier for the link
     */
    id: string;

    /**
     * A Message is a communication sent to a Contact.
     */
    message: MessagesAPI.Message | null;

    /**
     * @deprecated Use `message.id` instead.
     */
    message_id: string | null;

    /**
     * The original URL that was shortened
     */
    url: string;
  }
}

export interface MessageDeliveredWebhookEvent {
  /**
   * The ID of the account in which this event occurred
   */
  account_id: string;

  /**
   * The data associated with the event
   */
  data: MessageDeliveredWebhookEvent.Data;

  /**
   * The timestamp when this event occurred, in ISO8601 format
   */
  timestamp: string;

  /**
   * The type of the event. Always `message.delivered` for this event.
   */
  type: 'message.delivered';
}

export namespace MessageDeliveredWebhookEvent {
  /**
   * The data associated with the event
   */
  export interface Data {
    /**
     * The unique identifier for the message
     */
    id: string;

    /**
     * The content of the message
     */
    body: string | null;

    /**
     * The conversation this message belongs to
     */
    conversation: Data.Conversation;

    /**
     * When the message was added to the conversation, in ISO8601 UTC format. For
     * scheduled messages, this is the actual creation time, which may be later than
     * the requested send_at. For imported messages, this is the original creation
     * time.
     */
    created_at: string;

    /**
     * When the message was delivered
     */
    delivered_at: string;

    /**
     * The reason the message failed, or null if no failure reason is set
     */
    failure_reason: string | null;

    /**
     * Set of key-value pairs that will be stored with the object.
     */
    metadata: { [key: string]: string };

    /**
     * The message status represented by this event
     */
    status: 'delivered';

    /**
     * Attachments included with the message
     */
    attachments?: Array<Data.Attachment>;

    /**
     * The ID of the blast this message belongs to, if any. This can be used to
     * attribute messages back to a specific blast.
     */
    blast_id?: string;
  }

  export namespace Data {
    /**
     * The conversation this message belongs to
     */
    export interface Conversation {
      /**
       * The unique identifier for the conversation
       */
      id: string;

      /**
       * A contact who has consented to receive messages
       */
      contact: ContactsAPI.Contact;

      /**
       * A phone number that can be used to send and receive messages and calls
       */
      phone_number: PhoneNumbersAPI.PhoneNumber;
    }

    export interface Attachment {
      /**
       * The unique identifier for the attachment
       */
      id: string;

      /**
       * The type of attachment
       */
      type: 'file' | 'image' | 'link' | 'contact' | 'video';

      /**
       * The URL where the attachment can be downloaded
       */
      url: string;
    }
  }
}

export interface MessageFailedWebhookEvent {
  /**
   * The ID of the account in which this event occurred
   */
  account_id: string;

  /**
   * The data associated with the event
   */
  data: MessageFailedWebhookEvent.Data;

  /**
   * The timestamp when this event occurred, in ISO8601 format
   */
  timestamp: string;

  /**
   * The type of the event. Always `message.failed` for this event.
   */
  type: 'message.failed';
}

export namespace MessageFailedWebhookEvent {
  /**
   * The data associated with the event
   */
  export interface Data {
    /**
     * The unique identifier for the message
     */
    id: string;

    /**
     * The content of the message
     */
    body: string | null;

    /**
     * The conversation this message belongs to
     */
    conversation: Data.Conversation;

    /**
     * When the message was added to the conversation, in ISO8601 UTC format. For
     * scheduled messages, this is the actual creation time, which may be later than
     * the requested send_at. For imported messages, this is the original creation
     * time.
     */
    created_at: string;

    /**
     * When the message failed
     */
    failed_at: string;

    /**
     * The reason the message failed to be delivered, or null if no failure reason is
     * set
     */
    failure_reason: string | null;

    /**
     * Set of key-value pairs that will be stored with the object.
     */
    metadata: { [key: string]: string };

    /**
     * The message status represented by this event
     */
    status: 'failed';

    /**
     * Attachments included with the message
     */
    attachments?: Array<Data.Attachment>;

    /**
     * The ID of the blast this message belongs to, if any. This can be used to
     * attribute messages back to a specific blast.
     */
    blast_id?: string;
  }

  export namespace Data {
    /**
     * The conversation this message belongs to
     */
    export interface Conversation {
      /**
       * The unique identifier for the conversation
       */
      id: string;

      /**
       * A contact who has consented to receive messages
       */
      contact: ContactsAPI.Contact;

      /**
       * A phone number that can be used to send and receive messages and calls
       */
      phone_number: PhoneNumbersAPI.PhoneNumber;
    }

    export interface Attachment {
      /**
       * The unique identifier for the attachment
       */
      id: string;

      /**
       * The type of attachment
       */
      type: 'file' | 'image' | 'link' | 'contact' | 'video';

      /**
       * The URL to download the attachment
       */
      url: string;
    }
  }
}

export interface MessageReceivedWebhookEvent {
  /**
   * The ID of the account in which this event occurred
   */
  account_id: string;

  /**
   * The data associated with the event
   */
  data: MessageReceivedWebhookEvent.Data;

  /**
   * The timestamp when this event occurred, in ISO8601 format
   */
  timestamp: string;

  /**
   * The type of the event. Always `message.received` for this event.
   */
  type: 'message.received';
}

export namespace MessageReceivedWebhookEvent {
  /**
   * The data associated with the event
   */
  export interface Data {
    /**
     * The unique identifier for the message
     */
    id: string;

    /**
     * The content of the message
     */
    body: string | null;

    /**
     * The conversation this message belongs to
     */
    conversation: Data.Conversation;

    /**
     * When the message was added to the conversation, in ISO8601 UTC format. For
     * scheduled messages, this is the actual creation time, which may be later than
     * the requested send_at. For imported messages, this is the original creation
     * time.
     */
    created_at: string;

    /**
     * The reason the message failed, or null if no failure reason is set
     */
    failure_reason: string | null;

    /**
     * Set of key-value pairs that will be stored with the object.
     */
    metadata: { [key: string]: string };

    /**
     * When the message was received
     */
    received_at: string;

    /**
     * The message status represented by this event
     */
    status: 'received';

    /**
     * Attachments included with the message
     */
    attachments?: Array<Data.Attachment>;

    /**
     * The ID of the blast this message belongs to, if any. This can be used to
     * attribute messages back to a specific blast.
     */
    blast_id?: string;
  }

  export namespace Data {
    /**
     * The conversation this message belongs to
     */
    export interface Conversation {
      /**
       * The unique identifier for the conversation
       */
      id: string;

      /**
       * A contact who has consented to receive messages
       */
      contact: ContactsAPI.Contact;

      /**
       * A phone number that can be used to send and receive messages and calls
       */
      phone_number: PhoneNumbersAPI.PhoneNumber;
    }

    export interface Attachment {
      /**
       * The unique identifier for the attachment
       */
      id: string;

      /**
       * The type of attachment
       */
      type: 'file' | 'image' | 'link' | 'contact' | 'video';

      /**
       * The URL to download the attachment
       */
      url: string;
    }
  }
}

export interface MessageSentWebhookEvent {
  /**
   * The ID of the account in which this event occurred
   */
  account_id: string;

  /**
   * The data associated with the event
   */
  data: MessageSentWebhookEvent.Data;

  /**
   * The timestamp when this event occurred, in ISO8601 format
   */
  timestamp: string;

  /**
   * The type of the event. Always `message.sent` for this event.
   */
  type: 'message.sent';
}

export namespace MessageSentWebhookEvent {
  /**
   * The data associated with the event
   */
  export interface Data {
    /**
     * The unique identifier for the message
     */
    id: string;

    /**
     * The content of the message
     */
    body: string | null;

    /**
     * The conversation this message belongs to
     */
    conversation: Data.Conversation;

    /**
     * When the message was added to the conversation, in ISO8601 UTC format. For
     * scheduled messages, this is the actual creation time, which may be later than
     * the requested send_at. For imported messages, this is the original creation
     * time.
     */
    created_at: string;

    /**
     * The reason the message failed, or null if no failure reason is set
     */
    failure_reason: string | null;

    /**
     * Set of key-value pairs that will be stored with the object.
     */
    metadata: { [key: string]: string };

    /**
     * When the message was sent
     */
    sent_at: string;

    /**
     * The message status represented by this event
     */
    status: 'sent';

    /**
     * Attachments included with the message
     */
    attachments?: Array<Data.Attachment>;

    /**
     * The ID of the blast this message belongs to, if any. This can be used to
     * attribute messages back to a specific blast.
     */
    blast_id?: string;
  }

  export namespace Data {
    /**
     * The conversation this message belongs to
     */
    export interface Conversation {
      /**
       * The unique identifier for the conversation
       */
      id: string;

      /**
       * A contact who has consented to receive messages
       */
      contact: ContactsAPI.Contact;

      /**
       * A phone number that can be used to send and receive messages and calls
       */
      phone_number: PhoneNumbersAPI.PhoneNumber;
    }

    export interface Attachment {
      /**
       * The unique identifier for the attachment
       */
      id: string;

      /**
       * The type of attachment
       */
      type: 'file' | 'image' | 'link' | 'contact' | 'video';

      /**
       * The URL to download the attachment
       */
      url: string;
    }
  }
}

export interface NumberImportFailedWebhookEvent {
  /**
   * The ID of the account in which this event occurred
   */
  account_id: string;

  /**
   * The data associated with the event
   */
  data: NumberImportFailedWebhookEvent.Data;

  /**
   * The timestamp when this event occurred, in ISO8601 format
   */
  timestamp: string;

  /**
   * The type of the event. Always `number_import.failed` for this event.
   */
  type: 'number_import.failed';
}

export namespace NumberImportFailedWebhookEvent {
  /**
   * The data associated with the event
   */
  export interface Data {
    /**
     * The unique identifier for the import request
     */
    id: string;

    /**
     * The customer-visible reason the import could not be completed
     */
    failure_reason: string;

    /**
     * The E.164 phone numbers in the import request
     */
    phone_numbers: Array<string>;
  }
}

export interface PhoneNumberAttachedToCampaignWebhookEvent {
  /**
   * The ID of the account in which this event occurred
   */
  account_id: string;

  /**
   * The data associated with the event
   */
  data: PhoneNumberAttachedToCampaignWebhookEvent.Data;

  /**
   * The timestamp when this event occurred, in ISO8601 format
   */
  timestamp: string;

  /**
   * The type of the event. Always `phone_number.attached_to_campaign` for this
   * event.
   */
  type: 'phone_number.attached_to_campaign';
}

export namespace PhoneNumberAttachedToCampaignWebhookEvent {
  /**
   * The data associated with the event
   */
  export interface Data {
    /**
     * The unique identifier for the phone number
     */
    id: string;

    /**
     * Campaign attachment details for a domestic local phone number
     */
    campaign: Data.Campaign | null;

    /**
     * @deprecated Use `campaign.id` instead.
     */
    campaign_id: string;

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
  }

  export namespace Data {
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
}

export interface PhoneNumberImportedWebhookEvent {
  /**
   * The ID of the account in which this event occurred
   */
  account_id: string;

  /**
   * The data associated with the event
   */
  data: PhoneNumberImportedWebhookEvent.Data;

  /**
   * The timestamp when this event occurred, in ISO8601 format
   */
  timestamp: string;

  /**
   * The type of the event. Always `phone_number.imported` for this event.
   */
  type: 'phone_number.imported';
}

export namespace PhoneNumberImportedWebhookEvent {
  /**
   * The data associated with the event
   */
  export interface Data {
    /**
     * The unique identifier for the phone number
     */
    id: string;

    /**
     * Campaign attachment details for a domestic local phone number
     */
    campaign: Data.Campaign | null;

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
  }

  export namespace Data {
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
}

export interface RecordingCompletedWebhookEvent {
  /**
   * The ID of the account in which this event occurred
   */
  account_id: string;

  /**
   * The data associated with the event
   */
  data: RecordingCompletedWebhookEvent.Data;

  /**
   * The timestamp when this event occurred, in ISO8601 format
   */
  timestamp: string;

  /**
   * The type of the event. Always `recording.completed` for this event.
   */
  type: 'recording.completed';
}

export namespace RecordingCompletedWebhookEvent {
  /**
   * The data associated with the event
   */
  export interface Data {
    /**
     * The unique identifier for the recording
     */
    id: string;

    /**
     * The call that produced this recording
     */
    call: Data.Call;

    /**
     * The duration of the recording in seconds
     */
    duration: number;
  }

  export namespace Data {
    /**
     * The call that produced this recording
     */
    export interface Call {
      /**
       * The unique identifier for the call
       */
      id: string;

      /**
       * A contact who has consented to receive messages
       */
      contact: ContactsAPI.Contact;

      /**
       * The duration of the call in seconds
       */
      duration: number;

      /**
       * When the call was initiated
       */
      initiated_at: string;

      /**
       * The status of the call
       */
      status:
        | 'blocked'
        | 'busy'
        | 'canceled'
        | 'completed'
        | 'failed'
        | 'in_progress'
        | 'missed'
        | 'no_answer'
        | 'queued'
        | 'ringing';

      /**
       * The E.164 phone number of the caller
       */
      from?: string | null;

      /**
       * The Surge phone number ID (e.g. pn\_...)
       */
      phone_number_id?: string | null;

      /**
       * The E.164 phone number of the callee
       */
      to?: string | null;
    }
  }
}

export interface VoicemailReceivedWebhookEvent {
  /**
   * The ID of the account in which this event occurred
   */
  account_id: string;

  /**
   * The data associated with the event
   */
  data: VoicemailReceivedWebhookEvent.Data;

  /**
   * The timestamp when this event occurred, in ISO8601 format
   */
  timestamp: string;

  /**
   * The type of the event. Always `voicemail.received` for this event.
   */
  type: 'voicemail.received';
}

export namespace VoicemailReceivedWebhookEvent {
  /**
   * The data associated with the event
   */
  export interface Data {
    /**
     * The unique identifier for the voicemail
     */
    id: string;

    /**
     * The call that resulted in this voicemail
     */
    call: Data.Call;

    /**
     * The duration of the voicemail in seconds
     */
    duration: number;

    /**
     * The unique identifier for the recording
     */
    recording_id: string;
  }

  export namespace Data {
    /**
     * The call that resulted in this voicemail
     */
    export interface Call {
      /**
       * The unique identifier for the call
       */
      id: string;

      /**
       * A contact who has consented to receive messages
       */
      contact: ContactsAPI.Contact;

      /**
       * The duration of the call in seconds
       */
      duration: number;

      /**
       * When the call was initiated
       */
      initiated_at: string;

      /**
       * The status of the call
       */
      status:
        | 'blocked'
        | 'busy'
        | 'canceled'
        | 'completed'
        | 'failed'
        | 'in_progress'
        | 'missed'
        | 'no_answer'
        | 'queued'
        | 'ringing';

      /**
       * The E.164 phone number of the caller
       */
      from?: string | null;

      /**
       * The Surge phone number ID (e.g. pn\_...)
       */
      phone_number_id?: string | null;

      /**
       * The E.164 phone number of the callee
       */
      to?: string | null;
    }
  }
}

export type UnwrapWebhookEvent =
  | CallEndedWebhookEvent
  | CallFlowEventCreatedWebhookEvent
  | CallerIDNameApprovedWebhookEvent
  | CallerIDNameRejectedWebhookEvent
  | CallerIDNameSubmittedWebhookEvent
  | CampaignApprovedWebhookEvent
  | CampaignRejectedWebhookEvent
  | CampaignSubmittedWebhookEvent
  | CampaignWarningWebhookEvent
  | ContactOptedInWebhookEvent
  | ContactOptedOutWebhookEvent
  | ConversationCreatedWebhookEvent
  | LinkFollowedWebhookEvent
  | MessageDeliveredWebhookEvent
  | MessageFailedWebhookEvent
  | MessageReceivedWebhookEvent
  | MessageSentWebhookEvent
  | NumberImportFailedWebhookEvent
  | PhoneNumberAttachedToCampaignWebhookEvent
  | PhoneNumberImportedWebhookEvent
  | RecordingCompletedWebhookEvent
  | VoicemailReceivedWebhookEvent;

export declare namespace Webhooks {
  export {
    type CallEndedWebhookEvent as CallEndedWebhookEvent,
    type CallFlowEventCreatedWebhookEvent as CallFlowEventCreatedWebhookEvent,
    type CallerIDNameApprovedWebhookEvent as CallerIDNameApprovedWebhookEvent,
    type CallerIDNameRejectedWebhookEvent as CallerIDNameRejectedWebhookEvent,
    type CallerIDNameSubmittedWebhookEvent as CallerIDNameSubmittedWebhookEvent,
    type CampaignApprovedWebhookEvent as CampaignApprovedWebhookEvent,
    type CampaignRejectedWebhookEvent as CampaignRejectedWebhookEvent,
    type CampaignSubmittedWebhookEvent as CampaignSubmittedWebhookEvent,
    type CampaignWarningWebhookEvent as CampaignWarningWebhookEvent,
    type ContactOptedInWebhookEvent as ContactOptedInWebhookEvent,
    type ContactOptedOutWebhookEvent as ContactOptedOutWebhookEvent,
    type ConversationCreatedWebhookEvent as ConversationCreatedWebhookEvent,
    type LinkFollowedWebhookEvent as LinkFollowedWebhookEvent,
    type MessageDeliveredWebhookEvent as MessageDeliveredWebhookEvent,
    type MessageFailedWebhookEvent as MessageFailedWebhookEvent,
    type MessageReceivedWebhookEvent as MessageReceivedWebhookEvent,
    type MessageSentWebhookEvent as MessageSentWebhookEvent,
    type NumberImportFailedWebhookEvent as NumberImportFailedWebhookEvent,
    type PhoneNumberAttachedToCampaignWebhookEvent as PhoneNumberAttachedToCampaignWebhookEvent,
    type PhoneNumberImportedWebhookEvent as PhoneNumberImportedWebhookEvent,
    type RecordingCompletedWebhookEvent as RecordingCompletedWebhookEvent,
    type VoicemailReceivedWebhookEvent as VoicemailReceivedWebhookEvent,
    type UnwrapWebhookEvent as UnwrapWebhookEvent,
  };
}
