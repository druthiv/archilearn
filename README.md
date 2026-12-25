# SandWise website: how to run it yourself

The project was first called ArchiLearn, so the web address and repository still say `archilearn`. Do not rename the repository, because that breaks the current link.

- **Your website:** https://druthiv.github.io/archilearn/
- **Your files:** https://github.com/druthiv/archilearn
- **Your editor:** https://app.pagescms.org

Visitors won't see this page on the website.

## How it works

1. You change something in the editor and click **Save**.
2. The editor saves it to GitHub, where all your files live.
3. GitHub rebuilds the website. The change is live in a few minutes.

## Open the editor

**The first time**

1. Go to [app.pagescms.org](https://app.pagescms.org) and sign in with **GitHub**.
2. When it asks to install its GitHub App, choose **Only select repositories**, pick **archilearn**, and approve.
3. Open **archilearn**.

After that, just sign in and open the project.

## What each menu item changes

| In the editor | What it changes |
|---|---|
| Home page | Headline, main picture, the small box over it, picture cards, and the order of the sections |
| Design | The six brand colours, fonts and text size |
| Articles | Add, edit, hide or delete articles |
| News | The short dated updates on the home page |
| Materials | The entries in the materials guide |
| About page, Contact page | The text on those pages |
| Extra pages | Add a new page. It joins the top menu by itself. |
| Suppliers | The businesses on the Where to buy page |
| Contact details | Email and social links |
| Media | Your photos |

## Common jobs

**Write an article**

1. Click **Articles**, then **New entry**.
2. Fill in the headline, date and summary. Add a photo if you have one.
3. Write the article. The toolbar does headings, bold, links and pictures.
4. Turn off **Show on the website** if it isn't ready.
5. Click **Save**.

**Add a page:** click **Extra pages**, then **New entry**.

**Change colours or fonts:** click **Design**. Keep the background very light, and the text and button colours dark. Your brand kit is: background `#fdffe8`, text `#3f2d14`, buttons `#784f24`, green `#c9d29e`, tan `#ae875d`, sand `#dfc4a8`, with Fraunces for headings and Wix Madefor for text.

**Reorder the home page:** click **Home page** and drag the items under **Sections on the home page**. Remove one to hide it.

**Add a supplier:** click **Suppliers**, then **New entry**. It stays hidden until you turn on **Show on the website**. Check them first: ask for a recent test report, check any ISI licence in the BIS Care app, and ask where their sand or stone comes from. Get their permission before listing a personal phone number.

**Link to one of your own pages:** use `/materials/`, `/where-to-buy/`, `/articles/`, `/about/` or `/contact/` as the link.

**Photos:** shrink them to under 500 KB first. [squoosh.app](https://squoosh.app) does this free. Only use photos you took or have permission to use.

## Change the design

The editor handles content, colours, fonts and section order. For anything else, such as a new kind of section, ask Claude:

1. Go to [claude.ai/code](https://claude.ai/code) and connect GitHub when it asks.
2. Choose the **archilearn** repository.
3. Say what you want in plain words, for example "add a photo gallery to the home page".
4. When Claude finishes, click **Create PR**. This is a proposed change; nothing is live yet.
5. Open it on GitHub and click **Merge pull request**, then **Confirm merge**. Now it goes live.

This part needs a paid Claude plan. Everything else on this page doesn't.

## Undo a mistake

1. In the repository on GitHub, open the file and click **History**.
2. Click the version you want, then find **View file** in its **...** menu.
3. Copy the old text, go back to the current file, click the pencil, paste, and click **Commit changes**.

## Add your own domain later

1. Buy the name at [Cloudflare](https://www.cloudflare.com) or any other registrar. Compare the **renewal** price as well as the first-year price, and turn on auto-renew.
2. On GitHub, open the repository's **Settings**, then **Pages**. Type the domain under **Custom domain** and click **Save**.
3. In Cloudflare, open the domain's **DNS** records and add these. Set each one to **DNS only**.

| Type | Name | Points to |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `druthiv.github.io` |

   Once this is done, visitors to the old github.io address are sent to your new one.

4. Wait up to 24 hours. Then tick **Enforce HTTPS** in GitHub's Pages settings.

If these numbers stop working, check [GitHub's current list](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Fix problems

- **My change isn't showing.** Wait five minutes, then refresh with Ctrl+Shift+R (Cmd+Shift+R on a Mac).
- **Still nothing.** Open the **Actions** tab on GitHub. A red cross means the last change couldn't be read. The old version stays online. Undo the last change.

## Keep it running for years

- **Protect your GitHub account.** Turn on two-factor authentication and save the recovery codes. Use a personal email, not a university one.
- **Back up twice a year.** On the repository page, click **Code**, then **Download ZIP**.
- **If the editor ever closes down,** your website isn't affected. You can edit the same files on GitHub: open one, click the pencil, and click **Commit changes**. Articles are in `_posts`, materials in `_materials`, news in `_news`, suppliers in `_suppliers`, and settings in `_data`.
- **Recheck the facts yearly.** Rules, standards and links will change.
- **Keep private things out.** The repository is public, including old versions and hidden articles.
- **If SandWise starts selling online,** move to another host such as Cloudflare Pages. GitHub Pages isn't meant for online shops. Cloudflare has [a guide for moving a site like this](https://developers.cloudflare.com/pages/migrations/migrating-jekyll-from-github-pages/).

The material pictures were made for this site. The fonts are free to use; their licences are in `assets/fonts`.
