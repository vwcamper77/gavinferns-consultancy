# Business Explained launch

The four website-owned articles in `lib/business-explained.ts` also appear alongside approved SMR articles. Local campaign slugs are reserved. Keep article URLs clean. The blog and article links are usable with capture disabled. They respect the site's existing indexing settings.

| SMR item | Website path | Resource |
| --- | --- | --- |
| GFC-01 | /blog/grow-profitably | Profitable growth worksheet |
| GFC-06 | /blog/ai-consultant-or-chatgpt | AI build-or-buy checklist |
| GFC-04 | /blog/morning-business-briefing | Morning briefing template |
| GFC-20 | /blog/from-strategy-to-working-ai | One-page AI pilot brief |

After verifying the production pages, use the clean canonical URLs in the LinkedIn and Facebook captions. Leave the existing social drafts unscheduled. Instagram bio links require a separate destination check.

## First-party capture

Each article shows its own resource inline and at desktop exit intent after 12 seconds. Touch devices retain the inline offer. The blog index has an inline offer. All resources are printable and can be opened with no email. Each optional sign-up records the address, article or blog, placement, exact consent, time and version. It sends no messages and adds no analytics or URL parameters.

1. Confirm the business-owned PostgreSQL instance and private sales access. Apply `db/acquisition.sql` and `db/migrations/blog-subscribers.sql` first in disposable storage.
2. Verify a synthetic opt-in from the blog and an article, one resource-only visit, repeat submission, a withdrawal and a sales-only export. Configure the existing acquisition database and security settings and enable `SITE_BLOG_SIGNUP_ENABLED` in the test deployment.
3. Apply the migrations in approved production storage and enable capture after approval. Acquisition forms and analytics can stay off. Keep mailing and analytics flags separate. Do not enable public indexing through this change.
4. In Sales Administration, export the list. Import active subscribers only into the approved sender. Apply withdrawals as suppressions when refreshing the export. Set each message's unsubscribe destination to the exported per-contact URL or maintain synchronised suppression in the provider. No sending campaign is configured by this change.
