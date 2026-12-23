# claude-code-project

Work files for the team website «سەرپەرشتیاری پەیجەکان», which prepares daily posts for the Facebook pages «کەلار پایتەختی گەرمیان», «ڕەها میدیا» and «فیستیڤاڵی بازاڕ».

The live website is a Claude artifact: https://claude.ai/artifact/4aRDe3fDP1FK4zY1rheRya
`site/index.html` is a copy of the live page, saved when it was last published from here. If the live page was changed elsewhere since, the live page is the current version.

## Folders

- `site/index.html` – the website itself.
- `brand/raha-logo-white.png` – the Raha Media logo in white, cut from the team's logo image and used on the Raha graphics.
- `guide/` – team and supervisor guides (HTML and PDF) and the site's QR code.
- `post-studio/`
  - `plan.py`, `plan16.py` – scripts that built the one-month post plan (the second one for 16 Kalar posts a day).
  - `seed/`, `seed16/` – the plan posts those scripts produced, one JSON file per post, as written to the site's database.
  - `index.stale-before-redesign.html` – an old copy of the site from before its redesign. Do not publish it over the live page.
- `templates/` – graphic templates added to the live site:
  - `split-and-gold.js` – «هەواڵی دابەشکراو» and «نرخی زێڕ».
  - `price.js` – «نرخی بازاڕ بە وێنە» (daily dollar and gold graphics).

Before publishing anything, check the sources.
