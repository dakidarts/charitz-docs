<p align="center">
  <img src="assets/logo-mark.svg" alt="Charitz" width="88" height="88">
</p>

<h1 align="center">Charitz Documentation</h1>

<p align="center">
  The buyer manual, the Studio guide and the full feature inventory for <strong>Charitz</strong> - a donor-first charity platform you own, built with Django.
</p>

<p align="center">
  <a href="https://charitz.dakidarts.com"><img alt="Documentation site" src="https://img.shields.io/badge/docs-charitz.dakidarts.com-1F7A4D?style=flat-square"></a>
  <a href="https://demo-charitz.dakidarts.com"><img alt="Live demo" src="https://img.shields.io/badge/demo-live-C77C24?style=flat-square"></a>
  <img alt="Version" src="https://img.shields.io/badge/version-1.0.0-14201A?style=flat-square">
  <img alt="Django" src="https://img.shields.io/badge/Django-6.1-145C39?style=flat-square">
  <img alt="Locales" src="https://img.shields.io/badge/locales-6%20incl.%20RTL%20Arabic-2C6E8F?style=flat-square">
  <img alt="Tests" src="https://img.shields.io/badge/tests-351%20passing-1F7A4D?style=flat-square">
  <img alt="Editions" src="https://img.shields.io/badge/editions-dakidarts%20%C2%B7%20codester%20%C2%B7%20demo-5C6B60?style=flat-square">
</p>

---

## What is Charitz?

Charitz is a complete charity and NGO platform in one Django codebase: a public
website composed from reusable CMS sections, a three-pane visual Studio, a staff
console (Space), donations and shop payments, monthly giving, an email studio,
support, services, volunteers, financial transparency and six languages
including right-to-left Arabic. This repository is its documentation site.

<p align="center">
  <img src="assets/home.jpg" alt="The Charitz public homepage" width="880">
</p>

## Product tour

<table>
  <tr>
    <td width="50%"><img src="assets/studio.jpg" alt="The Content Studio"><br><strong>Content Studio</strong> - layers, true device previews and a schema-driven inspector.</td>
    <td width="50%"><img src="assets/dashboard.jpg" alt="The Space dashboard"><br><strong>Space</strong> - analytics, resources, media, support and settings in one console.</td>
  </tr>
  <tr>
    <td><img src="assets/shop.jpg" alt="The shop"><br><strong>Shop &amp; checkout</strong> - variants, discounts, shipping, tax and provider payments.</td>
    <td><img src="assets/donate.jpg" alt="The donation form"><br><strong>Giving</strong> - one-time and monthly donations with a donor portal.</td>
  </tr>
  <tr>
    <td><img src="assets/journal.jpg" alt="The journal"><br><strong>Journal</strong> - posts, categories, tags, authors and an RSS feed.</td>
    <td><img src="assets/cause.jpg" alt="A cause page"><br><strong>Causes</strong> - progress, updates, galleries, funding breakdown and donor walls.</td>
  </tr>
  <tr>
    <td><img src="assets/support.jpg" alt="The support inbox"><br><strong>Support</strong> - threaded replies, canned responses, SLA and satisfaction.</td>
    <td><img src="assets/workspace.jpg" alt="The services workspace"><br><strong>Services</strong> - requests, proposals, contracts, milestones and invoices.</td>
  </tr>
  <tr>
    <td><img src="assets/email-studio.jpg" alt="The email studio"><br><strong>Email studio</strong> - block composer, A/B subjects and scheduling.</td>
    <td><img src="assets/settings-theme.jpg" alt="Theme settings"><br><strong>Settings</strong> - branding, theme, payments, email and editions.</td>
  </tr>
  <tr>
    <td><img src="assets/media.jpg" alt="The media library"><br><strong>Media library</strong> - folders, renditions, duplicates and usage.</td>
    <td><img src="assets/analytics.jpg" alt="Analytics"><br><strong>Analytics</strong> - traffic, devices, languages, search intent and giving.</td>
  </tr>
</table>

<p align="center"><em>Dark mode is a peer, not an afterthought:</em><br>
<img src="assets/home-dark.jpg" alt="Homepage in dark mode" width="430"> <img src="assets/dashboard-dark.jpg" alt="Dashboard in dark mode" width="430"></p>

## What is inside

| Page | What it covers |
| --- | --- |
| [Features](https://charitz.dakidarts.com/features.html) | The honest inventory of every wired surface. |
| [Content Studio](https://charitz.dakidarts.com/content-studio.html) | Sections, drafts, publishing, translations, previews. |
| [Blocks](https://charitz.dakidarts.com/blocks.html) | Every registered section and its fields. |
| [Dashboard](https://charitz.dakidarts.com/dashboard.html) | Space, the design system and roles. |
| [Commerce](https://charitz.dakidarts.com/commerce.html) & [Donations](https://charitz.dakidarts.com/donations.html) | Products, orders, fulfilment, giving. |
| [Email studio](https://charitz.dakidarts.com/email-studio.html) | Campaigns, segments, delivery webhooks. |
| [Installation](https://charitz.dakidarts.com/installation.html) & [Configuration](https://charitz.dakidarts.com/configuration.html) | From archive to running site. |
| [Deployment](https://charitz.dakidarts.com/deployment.html) | nginx, gunicorn, cron jobs and backups. |
| [Licensing](https://charitz.dakidarts.com/licensing.html) & [Distribution](https://charitz.dakidarts.com/distribution.html) | The three editions and their rules. |
| [Testing](https://charitz.dakidarts.com/testing.html) | The suite, the smoke scripts and the accessibility audit. |
| [i18n](https://charitz.dakidarts.com/i18n.html) | Six locales and RTL Arabic. |

## Editions

| Edition | What it is |
| --- | --- |
| **dakidarts** | The full product; the Dakid Arts license hub is enforced. |
| **codester** | The marketplace edition; no license hub code ships at all. |
| **demo** | A read-only public preview - no writes, no settings changes. |

## How this site is built

The HTML here is generated from the application repository by
`scripts/build_documentation.py`. The screenshots in `assets/` are captured by
`scripts/capture_docs_screens.py`, and `assets/manifest.json` stores a hash of
every source file behind each shot - `scripts/check_docs_screens.py` fails when a
surface changed after its screenshot was taken, so stale images cannot ship.

```bash
# in the application repository
.venv/bin/python scripts/capture_docs_screens.py --base-url http://127.0.0.1:8099
.venv/bin/python scripts/check_docs_screens.py
```

This repository is deployed as the static docs site at
[charitz.dakidarts.com](https://charitz.dakidarts.com).

## Links

- Documentation: https://charitz.dakidarts.com
- Live demo: https://demo-charitz.dakidarts.com
- Maker: [Dakid Arts](https://dakidarts.com)

<p align="center"><sub>Built with care · Charitz 1.0.0 · Dakid Arts</sub></p>
