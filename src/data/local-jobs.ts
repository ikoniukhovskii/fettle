// Real recent Fettle jobs by neighbourhood (area-level only – no customer names or door numbers).
// Shown on area pages as local proof. Add new jobs here as they're done.
export interface LocalJob { hood: string; street: string; when: string; title: string; text: string }

export const LOCAL_JOBS: LocalJob[] = [
  { hood: 'fulham', street: 'New Kings Road, SW6', when: 'November 2026', title: 'Hallway & staircase refresh', text: 'For a short-let host between guests: walls filled and repainted, woodwork touched up and a written condition report with photos, then a completion report.' },
  { hood: 'battersea', street: 'Theatre Street, SW11', when: 'November 2026', title: 'End of tenancy clean, 2-bed flat', text: 'Kitchen and oven deep clean, bathroom limescale, every room top to bottom and carpets – done in a day to the agent’s check-out standard.' },
  { hood: 'battersea', street: 'Sisters Avenue, SW11', when: 'November 2026', title: 'Communal front door fixed', text: 'For a block manager: door closer adjusted, latch and lock serviced so the door shuts and locks properly again – plus a free return visit to check it.' },
  { hood: 'hammersmith', street: 'Hammersmith, W6', when: 'November 2026', title: 'Bathroom deep clean', text: 'Limescale, grout, mould on the sealant and glass – the whole bathroom brought back, with before-and-after photos.' },
  { hood: 'notting-hill', street: 'Notting Hill, W11', when: 'November 2026', title: 'Serviced apartments – repairs', text: 'Small plumbing and repair jobs across a serviced-apartment group’s Notting Hill flats, fitted around guest changeovers.' },
];

export function jobsFor(hood: string, near: string[] = []): { jobs: LocalJob[]; nearby: boolean } {
  const own = LOCAL_JOBS.filter((j) => j.hood === hood);
  if (own.length) return { jobs: own, nearby: false };
  const close = LOCAL_JOBS.filter((j) => near.includes(j.hood));
  return { jobs: close.slice(0, 3), nearby: true };
}
