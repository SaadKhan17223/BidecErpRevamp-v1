# CMS roles, workflow and verification

All rules below are enforced on the server (Payload access functions and hooks in `src/access` and `src/hooks`) and covered by `tests/int/cms.int.spec.ts`. Hiding something in the admin UI is never the only protection.

## Roles

| Capability | Super Admin | Admin | Publisher | Editor | SEO Manager | Sales Manager | Author |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manage users | All roles | All except Super Admin accounts | — | — | — | — | — |
| Site settings, integrations | Yes | Yes | — | — | — | — | — |
| Edit content | Yes | Yes | Yes | Yes | SEO fields and slug only | — | Own documents only |
| Publish, unpublish, schedule | Yes | Yes | Yes | — | — | — | — |
| Approve / request changes | Yes | Yes | Yes | — | — | — | — |
| Verify claims | Yes | Yes | Yes | — | — | — | — |
| Redirects | Yes | Yes | — | — | Yes | — | — |
| Navigation and footer | Yes | Yes | Yes | — | — | — | — |
| Media upload / delete | Yes / Yes | Yes / Yes | Yes / Yes | Yes / Yes | — | — | Upload and edit |
| Enquiries | All | All | — | — | — | Assigned to them | — |
| Audit log | Read | Read | — | — | — | — | — |

Nobody can change their own role or delete their own account. The first account created on a fresh install becomes Super Admin.

## Publishing workflow

1. **Draft.** Any content role creates or edits. Autosave keeps a draft; the live page is untouched.
2. **Preview.** The Preview / Live Preview buttons open the draft on the real site (signed-in users only).
3. **Submit for review.** Set *Review status* to *Submitted for review*.
4. **Review.** A Publisher sets *Approved* or *Changes requested* with notes.
5. **Publish, schedule or unpublish.** Publishers only. Scheduled jobs run as the user who scheduled them.
6. **History and rollback.** Each save creates a version (50 kept per document); any version can be restored.

Every create, update, publish, unpublish and delete is written to the immutable **Audit log**.

## Verified claims

Some content describes customers, people, products or partnerships. To prevent unverified claims reaching the live site:

| Content | Rule |
| --- | --- |
| Case studies, Real Estate ERP modules, ERP platforms, Team members | Cannot be published until a Publisher sets **Verification → Verified** and records the evidence. |
| Platform partner status | Only Publishers can set it, and only with a public https link to the vendor's partner directory. |
| Statistics blocks | Each number needs a source; only numbers a Publisher marks *Verified* are shown. |
| Testimonials | Shown only from case studies where a Publisher ticked *Consent confirmed*; the consent file is stored privately. |
| Logo strips | A logo is shown only after a Publisher confirms permission. |
| Contact details | Not used in structured data until *Confirmed* is ticked in Site settings. |

## Missing content

Each document has a sidebar list **Missing content (admin only)**. Use it to record what BidecERP still has to supply. It is never rendered for visitors.
