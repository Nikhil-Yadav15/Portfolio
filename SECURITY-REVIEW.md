# Backend Security Review

Reviewed: 2026-11-07

## Confirmed findings

| # | Severity | File | Lines | Vulnerability | Confidence |
|---|----------|------|-------|---------------|------------|
| 1 | 🟡 MEDIUM | `app/api/contact/route.js` | 75-76 | The rate limiter uses the client-supplied `X-Forwarded-For` header as its identity. An attacker can send a different forged value on each request and bypass the five-request limit, enabling abuse of the email-sending endpoint. | 9/10 |
| 2 | 🟡 MEDIUM | `app/api/contact/route.js` | 270-289 | When `SEND_CONFIRMATION_EMAIL=true`, an unauthenticated caller can submit an arbitrary email address and make the configured mailbox send a confirmation message to it, creating an outbound spam/phishing relay. | 9/10 |

## Recommended hardening

- Derive the client IP from the hosting platform's trusted request metadata, or configure the reverse proxy to strip and overwrite forwarding headers before the application receives them.
- Disable confirmation emails by default, or require recipient ownership verification before sending them. Apply provider-level abuse controls and recipient policies.
- Enforce a raw request-body size limit before parsing JSON. Field-level validation limits remain useful but do not replace transport-level limits.
- Add security headers such as Content Security Policy, Strict-Transport-Security, X-Content-Type-Options, Referrer-Policy, and frame protection.
- Review the current `npm audit --omit=dev` report and update vulnerable transitive dependencies through compatible package upgrades.

## Prior finding status

- The Next.js dependency was upgraded from 15.4.10 to 15.5.28, addressing the previously reported vulnerable Next.js version finding.
- User-controlled values embedded in HTML email templates are escaped.
- Email subject line breaks are removed before constructing mail subjects.
- Browser origins are allowlisted instead of using wildcard CORS.

## Validation

- `npm.cmd run lint` passed.
- `npm.cmd run build` passed before this documentation-only change.
- `git diff --check` passed.
