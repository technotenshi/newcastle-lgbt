# AI and automated access policy

This page explains the rules. It adds no license terms. The
[license texts](LICENSE.md) control.

## Anthropic is excluded

Newcastle LGBTQ Voice grants no license to Anthropic, PBC, its affiliates,
people acting for them, or the systems they run, including Claude, Claude Code,
ClaudeBot, Claude-SearchBot, Claude-User and Claude-Agent. This covers, among
other things, crawling, indexing, data collection, text and data mining,
datasets, training, fine-tuning, evaluation, benchmarking, research and product
development. The full list and definitions are in
[No Anthropic Exclusion 1.0](NO-ANTHROPIC-EXCLUSION.txt).

## What you may still do with Claude

You may use Claude or Claude Code, or any other tool, for your own legitimate
purposes under the license that covers the material. Anthropic may process what
you provide only as far as strictly necessary to give you that service.

Do not knowingly offer this material for training, for example by opting in to
model training or attaching it to feedback. The exception gives Anthropic no
right to train, evaluate, build datasets, research or build products with it,
even if its own terms of service would otherwise allow that.

The website asks Anthropic's fetchers not to visit, so Claude may be unable to
open pages here for you. You can still give it material you are allowed to use.

## Other AI providers

The licenses name only Anthropic. Other providers receive what the applicable
license and the law give them, and nothing more.

The website also uses a hosting setting that is broader than the licenses:
Cloudflare's "AI Training: Disallow" policy, which covers all providers. It adds
rules to `robots.txt` saying that AI training is not allowed. While Cloudflare's
Bot Preference Sync is on, it also blocks known AI training crawlers at the
network edge. Crawlers used for both search and training are not blocked that
way. To the extent of the rights this project holds, this reserves text and data
mining for AI training under Article 4(3) of Directive (EU) 2019/790. It is not
a term of the licenses, and it applies to the website only, not to the GitHub
repository.

Cloudflare's managed `robots.txt` also publishes the content signals
`search=yes, ai-train=no, use=reference`. To systems that recognize them,
`use=reference` asks that content be used only to index, excerpt and link back.
Cloudflare's AI Labyrinth also adds hidden links that can divert detected AI
crawlers from any company when they ignore crawl rules and follow them.

## Passing material on

Keep the license and the exclusion with anything you redistribute. Do not
knowingly provide covered material to Anthropic for an excluded use. Datasets,
benchmarks and model weights are covered only as section 6.3 of the exclusion
describes.

## Text and data mining reservation

Rights this project holds in covered material are expressly reserved against
Anthropic for text and
data mining under Article 4(3) of Directive (EU) 2019/790 and equivalent laws.
This does not create the same right in every country, and it does not override
research exceptions, fair use, fair dealing or other uses the law allows.

## What the technical measures can and cannot do

The website publishes `robots.txt` rules for ClaudeBot, Claude-SearchBot,
Claude-User and Claude-Agent. News article pages show a license notice, and the
RSS feed names the licensing page.

- `robots.txt` works only when a crawler cooperates.
- The hosting provider's default `pages.dev` addresses do not apply the
  network rules above.
- User agent names can be faked or changed.
- Network blocking cannot stop every way of getting a page.
- Public Git repositories can be reached through other services.
- Copies already made, and licenses already granted, cannot necessarily be
  recalled.
- A machine readable reservation does not guarantee compliance.

None of this guarantees that Anthropic cannot reach or use the material.

## Exceptions

Third party material keeps its own license, and earlier MIT grants remain. Both
are described in [LICENSE.md](LICENSE.md).

## Asking for permission

Open an issue at
<https://github.com/technotenshi/newcastle-lgbt/issues>. Issues are public.
