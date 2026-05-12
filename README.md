# English Media Club

A premium Persian-language English learning platform — public landing page,
member dashboard, and admin panel.

## Stack

- React + TypeScript + Vite
- Tailwind CSS (custom dark/gold design system)
- React Router (3 route groups)
- Recharts (admin charts)
- localStorage-backed mock backend (acts as the "native database" + "Lovable Auth")

> The spec calls for Lovable's built-in database and auth. Because this repo
> runs outside the Lovable runtime, the backend is implemented as a typed
> localStorage layer with the same table shape and a matching `useAuth` hook,
> so swapping to a real Lovable / Supabase backend is a one-file change in
> `src/lib/db.ts`.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build
npm run typecheck  # tsc -b --noEmit
```

## Demo accounts

| Role   | Email                          | Password   |
| ------ | ------------------------------ | ---------- |
| Admin  | `admin@englishmedia.club`      | `admin123` |
| Member | `member@englishmedia.club`     | `member123`|

Demo members across Bronze/Silver/Gold/Diamond leagues are seeded so the admin
views have realistic data.

## Routes

- `/` — Landing page (public)
- `/login` — Login (public; admin creates members from the admin panel)
- `/dashboard` — Member dashboard (protected)
- `/admin` — Admin panel (protected, `role=admin`, desktop only ≥1024px)

## Data model

See `src/types/index.ts`:

- `profiles` — auth_user_id, full_name, phone, role, current_day, streak,
  longest_streak, days_completed, last_active
- `daily_content` — day_number, session, type (vocab/phrases), theme,
  theme_tag, items[], audio_url
- `session_completions` — user_id, day_number, session, completed_at
- `audio_files` — day_number, session, file_url, file_name

## Streak logic

Implemented in `src/lib/db.ts` (`completeSession`):
when the third session of a day is completed, compare `last_active` to today —
+1 if yesterday, reset to 1 if a gap, no change if same day — and bump
`current_day`, `days_completed`, and `longest_streak`.

## League logic

`src/lib/league.ts` — derived on the fly from `days_completed`:
Bronze 0–7 · Silver 8–21 · Gold 22–45 · Diamond 46–90.

## Reset local data

Open DevTools and run `localStorage.removeItem('emc:db:v1')`, then reload.
