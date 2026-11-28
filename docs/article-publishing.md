# Website articles

Owners write and review private articles at https://www.socialmediareminder.com/articles using the Gavin Ferns site. The website's existing sales, tracking and indexing approvals stay unchanged. The public blog consumes only `content/smr-articles.json`, which the repository worker updates after explicit current-revision owner approval and publication confirmation.

The GitHub Actions article workflow authenticates to SMR with short-lived OIDC for this exact repository/main workflow. `mode=verify` inserts an unsaved fixture in its runner checkout, validates the native project and writes nothing remotely. Releases create a Git-reviewed change and wait for checks; completion requires the live revision fingerprint and sitemap. Repository release remains centrally disabled until verification and a later owner-approved release.

No WordPress installation, extra customer login, new tracking or automatic AI publication is introduced. The blog and article routes respect the existing indexing/VAT approval gate.
