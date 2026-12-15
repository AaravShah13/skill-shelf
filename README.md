# Skill Shelf

A website where people can download Claude skills and request new ones by email.

## 1. Request form
Requests are emailed to you through web3forms.com. The access key is in
`config.js`. To change which email gets requests, make a new key at
web3forms.com with that email and put it in `config.js`.

## 2. Add a new skill
1. Make a folder: `skills/my-new-skill/SKILL.md` (copy an existing one as a template).
2. Add its category to `CATEGORIES` in `build.py`.
3. Run `python3 build.py`. This makes the download zip and updates the website list.

## 3. Put it online (free)
- **Netlify:** go to app.netlify.com/drop and drag this whole folder onto the page.
- **GitHub Pages:** push this folder to a GitHub repo, then in Settings → Pages choose your main branch.
