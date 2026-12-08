# Shared

Types:

- <code><a href="./src/resources/shared.ts">Error</a></code>

# Accounts

Types:

- <code><a href="./src/resources/accounts.ts">Account</a></code>
- <code><a href="./src/resources/accounts.ts">AccountStatus</a></code>
- <code><a href="./src/resources/accounts.ts">AccountUsage</a></code>
- <code><a href="./src/resources/accounts.ts">Organization</a></code>

Methods:

- <code title="post /accounts">client.accounts.<a href="./src/resources/accounts.ts">create</a>({ ...params }) -> Account</code>
- <code title="get /accounts/{id}">client.accounts.<a href="./src/resources/accounts.ts">retrieve</a>(id) -> Account</code>
- <code title="patch /accounts/{id}">client.accounts.<a href="./src/resources/accounts.ts">update</a>(id, { ...params }) -> Account</code>
- <code title="get /accounts">client.accounts.<a href="./src/resources/accounts.ts">list</a>({ ...params }) -> AccountsCursor</code>
- <code title="delete /accounts/{id}">client.accounts.<a href="./src/resources/accounts.ts">archive</a>(id) -> Account</code>
- <code title="get /accounts/{account_id}/status">client.accounts.<a href="./src/resources/accounts.ts">retrieveStatus</a>(accountID, { ...params }) -> AccountStatus</code>
- <code title="get /accounts/{account_id}/usage">client.accounts.<a href="./src/resources/accounts.ts">retrieveUsage</a>(accountID, { ...params }) -> AccountUsage</code>

# Attachments

Types:

- <code><a href="./src/resources/attachments.ts">AttachmentGetFileResponse</a></code>

Methods:

- <code title="get /attachments/{attachment_id}/file">client.attachments.<a href="./src/resources/attachments.ts">getFile</a>(attachmentID) -> AttachmentGetFileResponse</code>

# Audiences

Types:

- <code><a href="./src/resources/audiences.ts">AudienceCreateResponse</a></code>

Methods:

- <code title="post /accounts/{account_id}/audiences">client.audiences.<a href="./src/resources/audiences.ts">create</a>(accountID, { ...params }) -> AudienceCreateResponse</code>
- <code title="post /audiences/{audience_id}/contacts">client.audiences.<a href="./src/resources/audiences.ts">addContact</a>(audienceID, { ...params }) -> Contact</code>
- <code title="get /audiences/{audience_id}/contacts">client.audiences.<a href="./src/resources/audiences.ts">listContacts</a>(audienceID, { ...params }) -> ContactsCursor</code>

# Blasts

Types:

- <code><a href="./src/resources/blasts.ts">Blast</a></code>

Methods:

- <code title="post /accounts/{account_id}/blasts">client.blasts.<a href="./src/resources/blasts.ts">create</a>(accountID, { ...params }) -> Blast</code>

# BlockedContacts

Types:

- <code><a href="./src/resources/blocked-contacts.ts">BlockedContact</a></code>

Methods:

- <code title="post /accounts/{account_id}/blocked_contacts">client.blockedContacts.<a href="./src/resources/blocked-contacts.ts">create</a>(accountID, { ...params }) -> BlockedContact</code>
- <code title="get /accounts/{account_id}/blocked_contacts">client.blockedContacts.<a href="./src/resources/blocked-contacts.ts">list</a>(accountID, { ...params }) -> BlockedContactsCursor</code>
- <code title="delete /blocked_contacts/{id}">client.blockedContacts.<a href="./src/resources/blocked-contacts.ts">delete</a>(id) -> BlockedContact</code>

# Campaigns

Types:

- <code><a href="./src/resources/campaigns.ts">Campaign</a></code>
- <code><a href="./src/resources/campaigns.ts">CampaignResendBrandVerificationMessageResponse</a></code>

Methods:

- <code title="post /accounts/{account_id}/campaigns">client.campaigns.<a href="./src/resources/campaigns.ts">create</a>(accountID, { ...params }) -> Campaign</code>
- <code title="get /campaigns/{id}">client.campaigns.<a href="./src/resources/campaigns.ts">retrieve</a>(id) -> Campaign</code>
- <code title="patch /campaigns/{id}">client.campaigns.<a href="./src/resources/campaigns.ts">update</a>(id, { ...params }) -> Campaign</code>
- <code title="get /accounts/{account_id}/campaigns">client.campaigns.<a href="./src/resources/campaigns.ts">list</a>(accountID, { ...params }) -> CampaignsCursor</code>
- <code title="post /accounts/{account_id}/brand_verification_messages">client.campaigns.<a href="./src/resources/campaigns.ts">resendBrandVerificationMessage</a>(accountID) -> CampaignResendBrandVerificationMessageResponse</code>

# Contacts

Types:

- <code><a href="./src/resources/contacts.ts">Contact</a></code>

Methods:

- <code title="post /accounts/{account_id}/contacts">client.contacts.<a href="./src/resources/contacts.ts">create</a>(accountID, { ...params }) -> Contact</code>
- <code title="get /contacts/{id}">client.contacts.<a href="./src/resources/contacts.ts">retrieve</a>(id) -> Contact</code>
- <code title="patch /contacts/{id}">client.contacts.<a href="./src/resources/contacts.ts">update</a>(id, { ...params }) -> Contact</code>
- <code title="get /accounts/{account_id}/contacts">client.contacts.<a href="./src/resources/contacts.ts">list</a>(accountID, { ...params }) -> ContactsCursor</code>

# Messages

Types:

- <code><a href="./src/resources/messages.ts">Message</a></code>

Methods:

- <code title="post /accounts/{account_id}/messages">client.messages.<a href="./src/resources/messages.ts">create</a>(accountID, { ...params }) -> Message</code>
- <code title="get /messages/{id}">client.messages.<a href="./src/resources/messages.ts">retrieve</a>(id) -> Message</code>
- <code title="get /accounts/{account_id}/messages">client.messages.<a href="./src/resources/messages.ts">list</a>(accountID, { ...params }) -> MessagesCursor</code>

# PhoneNumbers

Types:

- <code><a href="./src/resources/phone-numbers.ts">PhoneNumber</a></code>
- <code><a href="./src/resources/phone-numbers.ts">PhoneNumberListAvailableNumbersResponse</a></code>

Methods:

- <code title="get /phone_numbers/{id}">client.phoneNumbers.<a href="./src/resources/phone-numbers.ts">retrieve</a>(id) -> PhoneNumber</code>
- <code title="patch /phone_numbers/{id}">client.phoneNumbers.<a href="./src/resources/phone-numbers.ts">update</a>(id, { ...params }) -> PhoneNumber</code>
- <code title="get /accounts/{account_id}/phone_numbers">client.phoneNumbers.<a href="./src/resources/phone-numbers.ts">list</a>(accountID, { ...params }) -> PhoneNumbersCursor</code>
- <code title="get /accounts/{account_id}/available_phone_numbers">client.phoneNumbers.<a href="./src/resources/phone-numbers.ts">listAvailableNumbers</a>(accountID, { ...params }) -> PhoneNumberListAvailableNumbersResponsesCursor</code>
- <code title="post /accounts/{account_id}/phone_numbers">client.phoneNumbers.<a href="./src/resources/phone-numbers.ts">purchase</a>(accountID, { ...params }) -> PhoneNumber</code>
- <code title="delete /phone_numbers/{id}">client.phoneNumbers.<a href="./src/resources/phone-numbers.ts">release</a>(id) -> PhoneNumber</code>

# Recordings

Types:

- <code><a href="./src/resources/recordings.ts">RecordingRetrieveResponse</a></code>
- <code><a href="./src/resources/recordings.ts">RecordingListResponse</a></code>
- <code><a href="./src/resources/recordings.ts">RecordingDeleteResponse</a></code>
- <code><a href="./src/resources/recordings.ts">RecordingGetFileResponse</a></code>

Methods:

- <code title="get /recordings/{id}">client.recordings.<a href="./src/resources/recordings.ts">retrieve</a>(id) -> RecordingRetrieveResponse</code>
- <code title="get /accounts/{account_id}/recordings">client.recordings.<a href="./src/resources/recordings.ts">list</a>(accountID, { ...params }) -> RecordingListResponsesCursor</code>
- <code title="delete /recordings/{id}">client.recordings.<a href="./src/resources/recordings.ts">delete</a>(id) -> RecordingDeleteResponse</code>
- <code title="get /recordings/{recording_id}/file">client.recordings.<a href="./src/resources/recordings.ts">getFile</a>(recordingID) -> RecordingGetFileResponse</code>

# TollFreeCampaigns

Types:

- <code><a href="./src/resources/toll-free-campaigns.ts">TollFreeCampaign</a></code>
- <code><a href="./src/resources/toll-free-campaigns.ts">TollFreeCampaignConsentFlow</a></code>

Methods:

- <code title="post /accounts/{account_id}/toll_free_campaigns">client.tollFreeCampaigns.<a href="./src/resources/toll-free-campaigns.ts">create</a>(accountID, { ...params }) -> TollFreeCampaign</code>
- <code title="get /toll_free_campaigns/{campaign_id}">client.tollFreeCampaigns.<a href="./src/resources/toll-free-campaigns.ts">retrieve</a>(campaignID) -> TollFreeCampaign</code>
- <code title="patch /toll_free_campaigns/{campaign_id}">client.tollFreeCampaigns.<a href="./src/resources/toll-free-campaigns.ts">update</a>(campaignID, { ...params }) -> TollFreeCampaign</code>
- <code title="get /accounts/{account_id}/toll_free_campaigns">client.tollFreeCampaigns.<a href="./src/resources/toll-free-campaigns.ts">list</a>(accountID, { ...params }) -> TollFreeCampaignsCursor</code>

# Users

Types:

- <code><a href="./src/resources/users.ts">User</a></code>
- <code><a href="./src/resources/users.ts">UserTokenResponse</a></code>

Methods:

- <code title="post /accounts/{account_id}/users">client.users.<a href="./src/resources/users.ts">create</a>(accountID, { ...params }) -> User</code>
- <code title="get /users/{id}">client.users.<a href="./src/resources/users.ts">retrieve</a>(id) -> User</code>
- <code title="patch /users/{id}">client.users.<a href="./src/resources/users.ts">update</a>(id, { ...params }) -> User</code>
- <code title="get /accounts/{account_id}/users">client.users.<a href="./src/resources/users.ts">list</a>(accountID, { ...params }) -> UsersCursor</code>
- <code title="delete /users/{id}">client.users.<a href="./src/resources/users.ts">delete</a>(id) -> User</code>
- <code title="post /users/{user_id}/tokens">client.users.<a href="./src/resources/users.ts">createToken</a>(userID, { ...params }) -> UserTokenResponse</code>

# Verifications

Types:

- <code><a href="./src/resources/verifications.ts">Verification</a></code>
- <code><a href="./src/resources/verifications.ts">VerificationCheck</a></code>

Methods:

- <code title="post /accounts/{account_id}/verifications">client.verifications.<a href="./src/resources/verifications.ts">create</a>(accountID, { ...params }) -> Verification</code>
- <code title="post /verifications/{id}/checks">client.verifications.<a href="./src/resources/verifications.ts">check</a>(id, { ...params }) -> VerificationCheck</code>

# Webhooks

Types:

- <code><a href="./src/resources/webhooks.ts">CallEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallFlowEventCreatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallerIDNameApprovedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallerIDNameRejectedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallerIDNameSubmittedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CampaignApprovedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CampaignRejectedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CampaignSubmittedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CampaignWarningWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ContactOptedInWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ContactOptedOutWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConversationCreatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">LinkFollowedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">MessageDeliveredWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">MessageFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">MessageReceivedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">MessageSentWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">NumberImportFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">PhoneNumberAttachedToCampaignWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">PhoneNumberImportedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">RecordingCompletedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">VoicemailReceivedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">UnwrapWebhookEvent</a></code>

Methods:

- <code>client.webhooks.<a href="./src/resources/webhooks.ts">unwrap</a>(body) -> void</code>
