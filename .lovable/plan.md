# Phase 2 integration

## What will change
- Add the Phase 2 student question flow, saved-answer history, and admin workspace to the existing Arabic app without replacing the current homepage or sign-in experience.
- Add the required Cloud storage for questions, settings, and activity logs with explicit access rules. Keep privileged actions behind server-side sign-in and admin checks.
- Preserve the source's Gemini option and add the supported Lovable AI Gateway path. The question screen will show clearly when Gemini credentials are not yet available.
- Verify routes, student-only access, admin protections, and the question flow as far as the available account and AI credentials allow.

## Technical details
- Use an additive database migration; keep question ownership tied to app profiles, and grant database access only to the intended authenticated and trusted server roles.
- Reuse TanStack file routes and the existing authentication guard; place AI calls and privileged database operations inside server functions.
- Keep existing source profiles, user identities, and admin assignment pending until the required exports or account email are available.

## Not included
- Importing old users or question records: no sanitized exports were included.
- Live Gemini or signed-in admin verification until the required key and an admin account are available.