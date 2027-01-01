# LumieCreators website: how to put it online

Menus on these websites change now and then, so a button may have a slightly different name.
Never send your passwords or the Supabase secret key to anyone, or put them in these files.

## 1. Supabase (where sign-ups are saved)
1. Create a project and choose the **Sydney** region. Save the database password in your password manager.
2. Open **SQL Editor**, paste everything from `supabase/setup.sql`, and press **Run** once.
3. In **Settings > API Keys**, find your **secret key** (starts with `sb_secret_`). Also find the **project URL** (ends in `.supabase.co`). You'll need both in step 3.

## 2. GitHub (where the code is kept)
1. Create a new **private** repository called `lumiecreators-site`.
2. Choose **uploading an existing file**, and drag in everything inside this folder, not the folder itself.
3. Press **Commit changes**.

## 3. Vercel (what runs the site)
1. Choose **Add New > Project** and import `lumiecreators-site` from GitHub.
2. Before deploying, open **Environment Variables** and add these two:

| Name | Value |
|---|---|
| `SUPABASE_URL` | your project URL |
| `SUPABASE_SECRET_KEY` | your secret key |

3. Press **Deploy**. Vercel gives you a test address.

## 4. Test it
1. On the test address, send one brand form and one creator form.
2. In Supabase, open **Table Editor**. You should see them in `brand_signups` and `creator_signups`.
3. Delete the test rows.

## 5. Connect lumiecreators.com
1. In Vercel, open the project's **Settings > Domains** and add `lumiecreators.com` and `www.lumiecreators.com`.
2. Vercel shows the exact DNS records it needs. In Hostinger, open **Domains > lumiecreators.com > DNS** and add them.
3. Remove Hostinger's old parking record for the same name if there is one. Leave any email (MX) records alone.

## Before you launch
- [ ] hello@lumiecreators.com works. The site shows it as your contact address.
- [ ] `legalName` and `abn` are filled in, in `lib/site.js`.
- [ ] A lawyer has checked the privacy policy (`app/privacy/page.js`).
- [ ] Reels are added, with each creator's agreement.
- [ ] Vercel and Supabase are both on paid plans.
- [ ] `live` is changed to `true` in `lib/site.js`. Until then, the site asks Google not to list it.

## Adding reels
1. Upload MP4 files to `public/reels` (up to 25 MB each through GitHub's website).
2. Add a line for each in `lib/reels.js`. The example there shows how.

## Day to day
Sign-ups appear in Supabase's **Table Editor**, newest or oldest first, and can be exported as a spreadsheet.
Use the `status` and `team_notes` columns to track who you've contacted. There are no email alerts yet, so check it daily.
Saving a change in GitHub updates the live site automatically.
