# bargaintoss.com

The public BargainToss website: landing page with waitlist, Terms of Service,
Privacy Policy and Refund Policy. Plain HTML/CSS/JS, served by GitHub Pages
from the `main` branch at https://bargaintoss.com.

- `index.html` – landing page; the waitlist form posts to the Supabase
  `waitlist` table (insert-only) with the public publishable key.
- `terms.html`, `privacy.html`, `refunds.html` – policies (have a lawyer review
  before launch).
- `assets/` – styles, script, logo.
- `CNAME` – custom domain for GitHub Pages.

Fees on this site must match `lib/core/money/fees.dart` in the app repo.
