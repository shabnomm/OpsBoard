# OpsBoard

A weekly operations dashboard for a real estate agency, with an executive summary written by an LLM.

**[Live demo](https://ops-board-six.vercel.app)**

> The agency (Meridian Properties Group), its team and every number are sample data, defined in `app/page.tsx`.

## What it shows

- **Revenue overview:** weekly revenue, month to date, deals closed, average close time, active leads and conversion rate
- **Projects and pipeline:** progress, status and value for each project, with a weekly revenue trend
- **Team:** deals, leads and revenue for each agent
- **Executive summary:** one click sends the week's figures to an LLM, which returns a short summary with risks and recommendations

## Built with

Next.js 16, React 19, TypeScript, Tailwind CSS, Recharts, and Llama 3.3 70B through the Groq API.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. The summary needs a Groq API key in `.env.local`:

```bash
GROQ_API_KEY=your_key
```

The rest of the dashboard works without it.

## Limits

- The data is fixed in the code. No database or CRM is connected.
- The summary is not checked against the figures before it is shown.
