# DentalCRM frontend

Frontend za stomatološki CRM, izrađen u **Next.js 14 (App Router)**, TypeScriptu i Tailwind CSS-u.

## Pokretanje

1. Instalirajte zavisnosti:
   ```bash
   npm install
   ```
2. Kopirajte konfiguraciju:
   ```bash
   cp .env.local.example .env.local
   ```
3. Pokrenite razvojni server:
   ```bash
   npm run dev
   ```
4. Otvorite [http://localhost:3000](http://localhost:3000).

Demo prijava: `admin@dentalcrm.ba` / `Admin123!`.

## API i mock način rada

`NEXT_PUBLIC_API_URL` je postavljen na `https://localhost:7185/api`. Dok API nije dostupan, aplikacija automatski koristi realistične lokalne ogledne podatke iz `src/lib/mock.ts`. Za obavezno korištenje API-ja postavite `NEXT_PUBLIC_USE_MOCK=false` u `.env.local`.

## Restiliziranje

- Osnovne boje i globalni stilovi: `src/app/globals.css` (`:root`, posebno `--brand`).
- Tailwind proširene boje: `tailwind.config.ts`.
- Opće UI komponente: `src/components/ui/`.
- Navigacija i glavni okvir: `src/components/layout/Sidebar.tsx` i `Topbar.tsx`.
- Komponente domena: `src/components/patients/`, `appointments/`, `invoices/`, `dashboard/`.

## Produkcijska provjera

```bash
npm run build
```
