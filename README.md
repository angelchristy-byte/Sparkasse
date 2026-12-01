# s / One

**Verstehen. Erledigen. Profitieren.**

Clickable concept prototype of an "everything in one" Sparkasse app for young
customers (students, young professionals, international residents in Berlin).
Built for the HTW Berlin × Sparkasse AI Promptathon.

> This is a concept, not a real banking app. All data is sample data. There
> are no bank connections, no logins and no AI API calls. The text logo
> "s / One" is used instead of the protected Sparkasse logo.

## Idea: bundle, not invent

The app connects things Sparkasse already offers and makes them simpler:

| Screen | Builds on |
| --- | --- |
| Start ("Guten Tag, Mia") | App Sparkasse overview, news feed |
| Finanzen › Konto, Überweisen | App Sparkasse banking |
| Finanzen › Anlegen | S-Neo digital investing |
| Vorteile | S-Vorteilswelt rewards + local cashback (Heimvorteil) |
| Klartext | News explained in euros for your own numbers |
| S-Pass | Citizen document wallet and letter decoder |
| Assistent | Chatbot inspired by Linda, with hand-over to an adviser |

UI text is German; code and comments are English.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build in dist/
npm run lint     # type check
```

Stack: React 19, Vite, Tailwind CSS 4, motion, lucide-react.
