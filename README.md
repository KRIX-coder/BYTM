# ByTM AI — AI-Powered Trademark Docketing & Management Software

Marketing website for **ByTM AI**, an AI-integrated trademark docketing, automation and CRM platform for trademark professionals.

## Pages

- `index.html` — Home: The Future of Trademark Management
- `features.html` — Features: Powerful Tools. Intelligent Automation. (9 feature sections with sticky sub-nav)
- `about.html` — About Us: Why Choose Us, Vision, FAQ & Contact (demo request form at `#contact`)

## Run locally

```bash
node server.js
```

Then open <http://localhost:8080/>.

## Configuration

- WhatsApp number (demo form + floating chat button): `WHATSAPP_NUMBER` in [`js/script.js`](js/script.js)
- Email / phone: in the footer and contact section of each HTML page

## Images

Photos in `assets/img/` are from [Unsplash](https://unsplash.com) (Unsplash License — free for commercial use, no attribution required). Product UI visuals are built in HTML/CSS.

## Structure

```
.
├── index.html
├── features.html
├── about.html
├── css/style.css
├── js/script.js
├── assets/logo.svg
├── assets/img/      # Unsplash photos
└── server.js        # Tiny Node.js static file server
```
