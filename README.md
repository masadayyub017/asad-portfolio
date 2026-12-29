# Muhammad Asad Ayyub: Business Central portfolio

Next.js 16, React 19, Tailwind CSS 4. No extra packages and no external font requests.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where things are

| To change | Edit |
| --- | --- |
| Contact details, map topics, projects, skills, experience | `data/profile.js` |
| Sage 300 steps and mapping | `data/sage.js` |
| Support issues | `data/support.js` |
| AppSource and Fiverr links | `appSourceUrl` and `fiverrUrl` in `data/profile.js` |
| Requirement-to-AL example | `data/translation.js` |
| 3D map positions and drawing | `lib/scene.js` |
| Case studies | `app/projects/` |
| Payroll model | `lib/payroll.js` |
| Statement reader demo | `lib/mt940.js` and `components/StatementDemo.js` |
| Colors and layout | `app/globals.css` |
| Resume download | replace the PDF in `public/` |

## Logos

The site shows an official logo as soon as its file is in `public/logos`. Use `.svg`, `.png` or
`.webp` with these names, then refresh:

| File name | Where it shows |
| --- | --- |
| `mb-820` | Certification card (your own badge from Microsoft Learn or Credly) |
| `business-central`, `appsource`, `copilot`, `power-automate`, `power-bi`, `azure-devops`, `entra-id`, `vs-code` | Microsoft platform strip |

Microsoft owns these logos. Download them from Microsoft, don't recolor or reshape them, and check
that its trademark and icon terms allow your use. Without a file, the name shows on its own.

## Publish

Import the repository in Vercel; the site address is picked up automatically. On any other
host, set `NEXT_PUBLIC_SITE_URL` to the public address so link previews work.
