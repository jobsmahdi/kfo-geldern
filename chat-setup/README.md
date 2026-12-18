# Chat: switch on later (everything is already in this repo, currently OFF)

The website works normally without the chat. To enable it:

1. **Relay:** install Node.js, then in this folder run `npx wrangler login` and `npx wrangler deploy`
   (uses worker.js + wrangler.toml; needs a free Cloudflare account, domain on Cloudflare).
2. **Staff login:** Cloudflare Zero Trust > Access > Applications > Add self-hosted app for
   `www.kfo-geldern.de/team-chat*` and `www.kfo-geldern.de/chat/staff*`; policy: allow only staff e-mail addresses.
3. **Privacy:** add the texts from privacy.txt to the two privacy pages (have your data protection officer review).
4. **Switch on:** in /app.js change `enabled:false` to `enabled:true` and commit.
5. **Test:** staff open /team-chat/ ; on another device open the site and start a chat.

Domain used in the files: www.kfo-geldern.de (change it in worker.js, wrangler.toml, app.js, team-chat/index.html and _headers if different).
