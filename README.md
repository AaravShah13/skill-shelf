# Skill Shelf

A website where people can download Claude skills and request new ones by email.

## 1. Set your email
Your email is set in `config.js` (change it there if you ever need to).
Requests are sent through formsubmit.co (free, no account needed). The first
time someone submits the form, you get an "Activate" email. Click the link in
it once, and every request after that arrives in your inbox.

## 2. Add a new skill
1. Make a folder: `skills/my-new-skill/SKILL.md` (copy an existing one as a template).
2. Add its category to `CATEGORIES` in `build.py`.
3. Run `python3 build.py`. This makes the download zip and updates the website list.

## 3. Put it online (free)
- **Netlify:** go to app.netlify.com/drop and drag this whole folder onto the page.
- **GitHub Pages:** push this folder to a GitHub repo, then in Settings → Pages choose your main branch.
