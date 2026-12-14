# Email and communication

## Selection and sending policy
Choose approved Resend, SendGrid, Mailgun, Amazon SES, SMTP or equivalent; Twilio/WhatsApp only if required. Confirm verified sender, reply-to, environment, recipient permission, classification (transactional or marketing), opt-in/opt-out, locale, content and sending caps. For email verify SPF/DKIM/DMARC and provider domain setup with DNS owner; merge SPF according to DNS/provider guidance, do not create conflicting records or remove unrelated mail routing. DNS changes need separate approval.

Use provider-native identity messages when already approved; do not introduce duplicate password reset logic. Store template identifier/version and locale, not live tokenized content in logs. Escape user fields in HTML and plain text; validate links and redirect origins; avoid exposing one recipient to another. Render accessible text and HTML variants. Never put passwords or long-lived credentials in messages. Use verified tenant sender configuration, not arbitrary From fields.

## Send lifecycle
Persist logical message intent (tenant, trigger ID, recipient reference, template version) and dedupe. Check suppression/consent and quota at send time. Queue if needed and respect rate limits; use provider idempotency where available. Store provider message ID. Distinguish queued, accepted, delivered, bounced, complained, suppressed and unknown; not all providers report every state. Unknown sends require reconciliation, not blind repeated sends. Validate signed delivery events where supported and protect event endpoints.

## SMS and WhatsApp
Verify country, number and sender restrictions, user consent, approved templates, delivery windows, regional requirements and per-segment/conversation pricing. Keep verification-code flows separate from marketing. Redact numbers, message content and OTPs. Treat opt-out as a durable state; prevent retries of opted-out recipients. No real messages or campaign activation without authorized recipients and budget.

## Verification
Test template variables, links, escaping, mobile display, suppression, bounce/complaint, provider failure and duplicate events using approved sink/test addresses. Confirm accepted vs delivered evidence separately. Record DNS status only from observed checks. Never mark delivered based solely on API success.
