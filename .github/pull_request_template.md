## Summary

<!-- What changed and why. -->

## Handoff

PRs:
- 

Coolify label changes: yes/no

iotmainframe sync needed: yes/no

Cloudflare URLs to purge:
- 

## Regression check

- [ ] All 9 Quick Guides pages keep `noindex, nofollow`
- [ ] `robots.txt` stays `User-agent: *` and `Disallow: /`
- [ ] December 2025 theme export files and translation exports stay unchanged, except a named approved exception
- [ ] Owned files have no em dashes or en dashes
- [ ] The `safety` check is green

## Coolify/Cloudflare deltas

Coolify:
- none

Cloudflare:
- none

## Merge order

1. Wait until the `safety` check is green.
2. R&D Lab merges this pull request.
3. GitHub Pages publishes merged `main`.
4. Purge any Cloudflare URLs listed above after publish.
