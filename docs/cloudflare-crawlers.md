# Cloudflare crawler settings

The site runs on Cloudflare Pages behind the `newcastle.lgbt` zone (Free plan).
Cloudflare adds its own crawler rules to what the repository builds. The licensing
policy these support is in [AI-POLICY.md](../AI-POLICY.md).

## Settings observed on 2026-12-24

Dashboard location: Security, then Settings, filtered by Bot traffic.

| Setting                             | State                          | Expected effect                                                        |
| ----------------------------------- | ------------------------------ | ---------------------------------------------------------------------- |
| Managed `robots.txt`                | On                             | Prepends Cloudflare's rules and content signals to the repo file       |
| Bot Preference Sync                 | On                             | Turns "Training: Disallow" into an edge block for training crawlers    |
| Training                            | Disallow                       | All providers. Mixed search and training crawlers are not edge blocked |
| Search                              | Not blocked                    | This Cloudflare setting does not block search crawlers                 |
| Agent                               | Block only on pages with ads   | The site has no ads                                                    |
| Claude agent                        | Not blocked                    | `Claude-Agent` is only asked by `robots.txt`                           |
| AI Labyrinth                        | On                             | Hidden links can divert AI crawlers that ignore crawl rules            |
| WAF custom rules                    | None                           | All 5 Free plan rules are unused                                       |

A request with a `ClaudeBot` user agent received HTTP 403. `Claude-User` and
`Claude-SearchBot` received HTTP 200.

## Required changes

None. The owner chose to keep "Training: Disallow" for all providers. Anthropic
specific rules come from the `robots.txt` groups in `nuxt.config.ts`.

Do not change Training to Block without a new decision. That policy also covers
crawlers used for both search and training.

## Approved changes, to apply after merge

### 1. Block Anthropic fetchers at the edge

Without this, `robots.txt` is the only restriction on `Claude-SearchBot`,
`Claude-User` and `Claude-Agent`.

Use Cloudflare's own controls: in AI Crawl Control, set `ClaudeBot`, `Claude-SearchBot` and `Claude-User` to Block;
under AI Crawler and Agent access policies, set the Claude agent to Block.

If those controls are unavailable, create a custom rule under Security rules with the action Block and this
expression:

```text
(http.host in {"newcastle.lgbt" "www.newcastle.lgbt"}) and (http.user_agent contains "ClaudeBot" or http.user_agent contains "Claude-SearchBot" or http.user_agent contains "Claude-User" or http.user_agent contains "Claude-Agent") and http.request.uri.path ne "/robots.txt"
```

`/robots.txt` stays open so that Anthropic's crawlers can read the opt out. The
rule also blocks an independent user's Claude fetches that send one of these
user agents. User agent strings can be faked. To undo, delete the rule.

### 2. Redirect the production `pages.dev` address

`newcastle-lgbt.pages.dev` serves the site without the zone's rules. Cloudflare
documents a [Bulk Redirect to the custom domain](https://developers.cloudflare.com/pages/how-to/redirect-to-custom-domain/).
Leave "Include subdomains" off, or pull request previews will redirect too.
Preview addresses stay outside the zone rules either way.

## Check after each deploy

```sh
curl -s https://newcastle.lgbt/robots.txt
for agent in ClaudeBot Claude-SearchBot Claude-User Claude-Agent; do
  curl -s -o /dev/null -w "$agent %{http_code}\n" -A "Mozilla/5.0 (compatible; $agent/1.0)" https://newcastle.lgbt/
  curl -s -o /dev/null -w "$agent robots.txt %{http_code}\n" -A "Mozilla/5.0 (compatible; $agent/1.0)" https://newcastle.lgbt/robots.txt
done
curl -s -o /dev/null -w '%{http_code}\n' -A 'Mozilla/5.0 (compatible; Googlebot/2.1)' https://newcastle.lgbt/
curl -s -o /dev/null -w '%{http_code}\n' https://newcastle.lgbt/licensing
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' https://newcastle-lgbt.pages.dev/
```

Expect Cloudflare's managed block followed by the repo groups for `ClaudeBot`, `Claude-SearchBot`, `Claude-User` and
`Claude-Agent`, and `robots.txt` readable (200) by each. Once the blocks above are applied, each agent gets 403 on
`/`. Googlebot and `/licensing` get 200. Once the redirect is applied, the `pages.dev` address answers 301 to
`newcastle.lgbt`; open a pull request preview to confirm previews still load. A spoofed user agent test does not show
how Cloudflare treats the real crawler.

## Sources

- [Block AI bots and crawler policies](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/)
- [Managed robots.txt](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/)
- [AI Labyrinth](https://developers.cloudflare.com/bots/additional-configurations/ai-labyrinth/)
- [WAF custom rules](https://developers.cloudflare.com/waf/custom-rules/)
- [Anthropic crawlers](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- [Anthropic hosted browsers](https://support.claude.com/en/articles/18234133-how-do-anthropic-hosted-browsers-identify-themselves-when-they-browse-the-web-on-a-user-s-behalf)
