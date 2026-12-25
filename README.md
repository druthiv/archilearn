# ArchiLearn website: how to run it yourself

This guide covers putting the site online, connecting a domain, and updating it. Everything happens in your web browser. You don't need Claude, any paid software or any coding.

Visitors won't see this page on the website. It lives here so you can always find it.

**Contents**

1. [How it works](#1-how-it-works)
2. [Put it online](#2-put-it-online)
3. [Fill in your details](#3-fill-in-your-details)
4. [Update the site](#4-update-the-site)
5. [Add your own domain](#5-add-your-own-domain)
6. [Fix problems](#6-fix-problems)
7. [Keep it running for years](#7-keep-it-running-for-years)

---

## 1. How it works

- **Your content** is a set of text files in this folder.
- **GitHub** stores the files and remembers every version.
- **GitHub Pages** is GitHub's free website service. When you save a change, a tool called Jekyll turns the text files into web pages and puts them online.

You edit a text file, click **Commit changes** ("commit" is GitHub's word for save), and the site updates in a few minutes.

## 2. Put it online

You need a free GitHub account. Use a personal email address, not a university one you may lose.

**Make a home for the files**

1. Sign in at [github.com](https://github.com).
2. Click the **+** at the top right, then **New repository**. A repository is a project folder.
3. Name it `archilearn`.
4. Choose **Public**. Free accounts can only publish a website from a public repository.
5. Leave everything else as it is and click **Create repository**.

**Upload the files**

6. On your computer, unzip the website file. Open the folder so you can see `_config.yml`, `_posts`, `assets` and the rest.
7. On the new repository's page, click **uploading an existing file**.
8. Select everything *inside* the folder and drag it onto the page. Don't drag the outer folder itself, because `_config.yml` must be at the top level.
9. Wait for every file to finish, then click **Commit changes**.

**Switch the website on**

10. Click **Settings** in the repository's top menu, then **Pages** on the left.
11. Under **Source**, choose **Deploy from a branch**.
12. Under **Branch**, choose **main** and **/ (root)**, then click **Save**.
13. Wait a few minutes and refresh. Your address appears at the top of that page:

    `https://YOUR-USERNAME.github.io/archilearn/`

The site is now live.

> Public means anyone can read these files, including old versions. Never put passwords, private phone numbers or unpublished plans here.

## 3. Fill in your details

1. Click the file `_config.yml`.
2. Click the **pencil icon** at the top right.
3. Type between the quote marks, for example `contact_email: "hello@example.com"`.
4. Click **Commit changes**, then **Commit changes** again.

| Setting | What it does |
|---|---|
| `contact_email` | Shows on the Contact page. Use an address made for ArchiLearn, as spam is likely. |
| `contact_form` | A link to a Google Form, if you'd rather not show an email address |
| `instagram`, `linkedin` | Adds links at the bottom of every page |
| `founder` | Adds a "Who we are" section to the About page |

Until you add an email or a form, the Contact page says your details are coming soon.

## 4. Update the site

### Which file is which

| To change | Open |
|---|---|
| Site name, contact details, social links | `_config.yml` |
| Articles | `_posts` folder |
| Materials in the guide | `_materials` folder |
| About page | `about.md` |
| Contact page | `contact.md` |
| Home page | `index.html` (change only the words between the `<` `>` tags) |
| Colours | The list at the top of `assets/style.css` |
| Photos | `assets/images` folder |

To edit any of them: open the file, click the pencil, make the change, click **Commit changes**.

### Write a new article

1. Open `_drafts`, then `copy-me-new-article.md`. Click the **pencil** and copy all the text. Then leave the page without saving.
2. Go back to the main page and open the `_posts` folder.
3. Click **Add file**, then **Create new file**.
4. Name it with the date first, then the title, with hyphens instead of spaces:

   `2027-01-15-visiting-a-recycling-plant.md`

5. Paste the text and replace it with your own. Keep the two `---` lines and the quote marks around the title and summary.
6. Click **Commit changes**.

It appears on the Articles page and the home page by itself.

### Formatting

| Type this | To get |
|---|---|
| `## Heading` | A heading |
| `**bold**` | **bold** |
| `[the words](https://example.com)` | A link |
| `- item` | A bullet point |
| An empty line | A new paragraph |

### Add a photo to an article

1. Shrink the photo first. Under 500 KB keeps the site quick on mobile data. [squoosh.app](https://squoosh.app) does this free.
2. Give it a simple name with no spaces, such as `riverbank.jpg`.
3. Open `assets`, then `images`. Click **Add file**, then **Upload files**, and commit.
4. Put this line in your article, with your own file name and description:

   ```
   ![Trucks parked on a dry riverbank]({{ '/assets/images/riverbank.jpg' | relative_url }})
   ```

Only use photos you took or have permission to use.

### Add a material

1. Open any file in `_materials`, click the **pencil**, copy the text and leave without saving.
2. In `_materials`, click **Add file**, then **Create new file**. Name it something like `bamboo.md`.
3. Paste and rewrite. `order` sets its position in the list. `for` decides which filters show it, using `concrete`, `walls` or `plaster`.

If a line of text contains a colon followed by a space, put quote marks around the whole line's text.

### Delete something

Open the file, click the **...** menu at the top right, choose **Delete file** and commit.

### Undo a mistake

Every version is kept.

1. Open the file and click **History**.
2. Click the version you want, then find **View file** in its **...** menu.
3. Copy the old text, go back to the current file, and paste it over the new text.

## 5. Add your own domain

This is optional. The free address keeps working without it.

**Buy it**

1. Create a free account at [cloudflare.com](https://www.cloudflare.com) and look for **Domain Registration**. Any other registrar is fine too.
2. Search for the name you want. Compare the **renewal** price as well as the first-year price, because some sellers start cheap and then raise it.
3. Buy it in your own name and turn on **auto-renew**.

**Tell GitHub about it**

4. In your repository, go to **Settings**, then **Pages**.
5. Type your domain under **Custom domain** and click **Save**. Do this before the next part.

**Point the domain at GitHub**

6. In Cloudflare, open your domain, then **DNS**, then **Records**.
7. Add these five records. Set each one to **DNS only** (grey cloud).

| Type | Name | Points to |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `YOUR-USERNAME.github.io` |

8. Wait. It can take up to 24 hours.
9. Back in GitHub's **Pages** settings, tick **Enforce HTTPS** once it lets you. This gives visitors the padlock.

If these numbers ever stop working, check [GitHub's current list](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## 6. Fix problems

**My change isn't showing.** Wait five minutes, then refresh with Ctrl+Shift+R (Cmd+Shift+R on a Mac).

**It still isn't showing.** Click the **Actions** tab. A green tick means the site was updated. A red cross means it couldn't read a file. Your old version stays online, so nothing is lost. The usual causes are:

- a missing quote mark, or a missing `---` line at the top of a file
- an article name that doesn't start with a date like `2027-01-15-`
- a quote mark `"` inside a title that already has quote marks around it

If you can't find it, undo your last change.

**The page has no colours or pictures.** The `assets` folder didn't upload. Upload it again.

**I see a 404 page.** Check that `_config.yml` and `index.html` are at the top level of the repository, not inside another folder.

## 7. Keep it running for years

- **Protect your GitHub account.** Turn on two-factor authentication under **Settings**, then **Password and authentication**. Save the recovery codes somewhere safe.
- **Renew the domain**, if you buy one. Keep the payment card and email address up to date.
- **Back up twice a year.** On the repository's main page, click **Code**, then **Download ZIP**.
- **Recheck the facts yearly.** Rules, standards and links in the materials guide will change.

**If ArchiLearn starts selling online**, move to another host. GitHub Pages isn't meant for online shops or businesses that mainly take payments. Cloudflare Pages is a free option, and it has [a guide for moving a site like this one](https://developers.cloudflare.com/pages/migrations/migrating-jekyll-from-github-pages/). Your content and domain move with you.

Never collect passwords or payment details through this site.

The fonts, Anek Latin and Mukta, are free to use and are stored in `assets/fonts` with their licences.
