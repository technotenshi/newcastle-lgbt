# Licensing

Newcastle LGBTQ Voice uses different licenses for different kinds of material.
No single license covers the whole repository or website.

Copyright (c) 2024-2026 Newcastle LGBTQ Voice.

These terms apply from the commit that adds this file. See
[Earlier grants](#earlier-grants) for what was published before it.

## Which license applies

| Material                                        | Paths                                                                                                                 | License                                                                                   |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Software, configuration, prompts, software docs | code, build and CI files, `.agents/`, `docs/` except the paths below, `AGENTS.md`, `README.md`                        | [Newcastle Software License 1.0](LICENSES/LicenseRef-HL3-NoAnthropic-1.0.txt)             |
| Journalism, investigations, commentary          | `content/news/`, `content/council/`, `docs/research/`                                                                 | [Newcastle Editorial License 1.0](LICENSES/LicenseRef-Editorial-NoAnthropic-1.0.txt)      |
| Educational and community resources             | `content/events/`, `content/features.json`, `GLOSSARY.md`, the authoring, editorial and image guides in `docs/`       | [Newcastle Community Share Alike License 1.0](LICENSES/LicenseRef-Educational-NoAnthropic-1.0.txt) |
| Logos, icons, visual identity                   | the icon files in `public/`                                                                                           | [All rights reserved](LICENSES/LicenseRef-AllRightsReserved.txt)                          |
| Images, theme and font files                    | `assets/` except the paths below, `docs/lighthouse/`                                                                  | [No license granted](LICENSES/LicenseRef-NoGrant.txt)                                     |
| Third party code and photographs                | see [Third party material](#third-party-material)                                                                     | their own licenses                                                                        |

[`REUSE.toml`](REUSE.toml) is the exact, machine readable path map. A file that
is not listed there carries no license grant.

Page templates in `pages/`, `components/` and `layouts/` are software, including
the interface text and organization descriptions written inside them.

### Order of precedence

1. A third party's own license or notice for its material.
2. An entry in `REUSE.toml` marked `override`. It is used only where a notice
   embedded in a file does not describe the whole file.
3. A valid license notice inside a file, or in an adjacent `.license` file.
4. Other entries in `REUSE.toml`.

This document summarizes. If it differs from a license text, the license text
controls.

## What you may do

| License         | Redistribute             | Modify                   | Commercial use           | What you must keep or give                                      |
| --------------- | ------------------------ | ------------------------ | ------------------------ | --------------------------------------------------------------- |
| Software        | Yes, under these terms   | Yes, under these terms   | Yes, under these terms   | Whole license, copyright notices, change notices                |
| Editorial       | Yes, unchanged           | Privately, noncommercial | No                       | Credit, title, link, license and exclusion                      |
| Community       | Yes                      | Yes, share alike         | Yes                      | Credit, title, link, changes, same license and exclusion        |
| All rights      | No                       | No                       | No                       | Ask first                                                       |
| No grant        | Ask the owner            | Ask the owner            | Ask the owner            | Whatever the owner requires                                     |

The software license also sets human rights conditions on anyone who uses the
code, including a bar on government agencies and multinational corporations that
participate in mass surveillance programs, and on their representatives,
agents, affiliates, successors, attorneys and assigns that do. Read it before you use the software.

The law may allow some uses without any license, such as quotation, fair use or
fair dealing. These terms do not limit that.

## No Anthropic Exclusion

The software, editorial and community licenses each include
[No Anthropic Exclusion 1.0](NO-ANTHROPIC-EXCLUSION.txt). In short:

- Anthropic, its affiliates, people acting for them and their systems receive no
  rights.
- You may still use Claude or Claude Code for your own work with this material,
  within the limits in section 5 of the exclusion.
- If you pass material on, the exclusion goes with it.
- Other AI providers are not named. They get only what the license and the law
  give them.

[AI-POLICY.md](AI-POLICY.md) explains this, and the website's access controls,
in plain language.

## These are custom licenses

The three custom licenses are not OSI approved open source licenses and are not
Creative Commons licenses. The software license contains the Hippocratic License
3.0 text with its Mass Surveillance module, but is not the Hippocratic License. The identifiers beginning with
`LicenseRef-` are this project's own and are not registered SPDX licenses.

| Category                    | What it covers here                     |
| --------------------------- | --------------------------------------- |
| OSI approved open source    | Only third party code that says so      |
| Ethical source, source available | The software license                |
| Open content style, custom  | The community license                   |
| Restricted content, custom  | The editorial license                   |
| Reserved rights             | Branding                                |

## Earlier grants

From September 2024 this repository was published under the MIT License, kept
verbatim in [LICENSES/MIT.txt](LICENSES/MIT.txt). That grant is not revoked.
Versions of files published under it remain available under it, to the extent
this project held the rights, to anyone, including Anthropic. The new terms
apply to new material and to new protected changes.

Publishing a public repository on GitHub also gives GitHub and its users the
rights described in GitHub's Terms of Service.

## What this project may not own

Facts, ideas and public domain material are not protected. Material generated by
AI without enough human authorship may not be protected either, and some images,
text and code here were made with AI tools. Each license covers only the rights
this project actually holds.

## Third party material

| Material                                           | Where                                                                                        | Terms                                                        |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Bootstrap 5.0.1, with Normalize.css                | `assets/bootstrap/`                                                                          | [MIT](assets/bootstrap/LICENSE)                              |
| yt-player by Feross Aboukhadijeh                   | `assets/ytplayer/`                                                                           | [MIT](assets/ytplayer/LICENSE)                               |
| Official election figures                          | `docs/research/*.csv`                                                                        | Facts. No license claimed                                    |
| Lighthouse report code                             | `docs/lighthouse/home.report.html`                                                           | Apache 2.0                                                   |
| Courthouse photograph by Joe Mabel                 | `assets/images/news/20261110-01-i638-lawsuit-filed.png`                                      | [CC BY-SA 4.0](LICENSES/CC-BY-SA-4.0.txt)                    |
| Transgender flag photograph, Foreign and Commonwealth Office | `assets/images/news/20261110-01-i638-lawsuit-filed-header.png`                     | [CC BY 2.0](LICENSES/CC-BY-2.0.txt)                          |
| Hippocratic License text                           | inside the software license                                                                  | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)                  |
| Council portraits, organization logos, event and news photographs, flag artwork | `assets/images/`                                                | Their owners' terms. Not established here                    |
| Mobirise theme and icons, Socicon font, other theme scripts | `assets/`                                                                           | Their authors' terms. Not established here                   |
| Quotations and cited material                      | articles and research                                                                        | Their authors' rights                                        |
| Dependencies                                       | installed from `package.json`, not stored here                                               | Their own licenses                                           |

This project adds no restriction to third party material.

## Branding and endorsement

No license here grants permission to use the project's name, icons or visual
identity as your own, and none implies that the project endorses or is
affiliated with you. See [TRADEMARKS.md](TRADEMARKS.md).

## Contributing

By submitting a contribution you agree that it is licensed under the license
that covers the path you change, and you confirm that you have the right to
license it that way. Label third party material with its owner, source and
license, and add it to `REUSE.toml`.

## Asking for permission

Open an issue at
<https://github.com/technotenshi/newcastle-lgbt/issues>. Issues are public, so
do not include private information. Only a written reply from the project grants
permission.
