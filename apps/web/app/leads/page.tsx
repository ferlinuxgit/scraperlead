import Link from 'next/link';
import { LeadsClient } from './leads-client';

export default function LeadsPage() {
  return (
    <main style={{ padding: '2rem', display: 'grid', gap: '1rem' }}>
      <h1>Leads</h1>
      <p>Ruta de dominio conectada a la API base (`GET /leads` + `POST /leads/import`).</p>
      <LeadsClient />
      <Link href="/">Volver al inicio</Link>
    </main>
  );
}
