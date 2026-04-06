'use client';

import type { LeadSummary } from '@scraperlead/types';
import { useEffect, useMemo, useState } from 'react';

type LeadsResponse = {
  items: LeadSummary[];
  total: number;
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:4000';

export function LeadsClient() {
  const [items, setItems] = useState<LeadSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [domain, setDomain] = useState('');
  const [mainUrl, setMainUrl] = useState('');
  const [source, setSource] = useState('manual:web-form');
  const [score, setScore] = useState('50');

  async function loadLeads(cancelled = false) {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_BASE_URL}/leads`, {
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) {
        throw new Error(`API /leads respondió con estado ${response.status}`);
      }

      const data = (await response.json()) as LeadsResponse;
      if (!cancelled) {
        setItems(data.items ?? []);
      }
    } catch (fetchError) {
      if (!cancelled) {
        const message =
          fetchError instanceof Error ? fetchError.message : 'No se pudo cargar el listado de leads';
        setError(message);
      }
    } finally {
      if (!cancelled) {
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    let cancelled = false;

    loadLeads(cancelled);
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleImportLead(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setSubmitting(true);
      setError(null);

      const response = await fetch(`${API_BASE_URL}/leads/import`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          domain: domain.trim() || undefined,
          mainUrl: mainUrl.trim() || undefined,
          source: source.trim() || undefined,
          score: Number(score),
        }),
      });

      if (!response.ok) {
        throw new Error(`API /leads/import respondió con estado ${response.status}`);
      }

      setDomain('');
      setMainUrl('');
      setSource('manual:web-form');
      setScore('50');
      await loadLeads(false);
    } catch (importError) {
      const message =
        importError instanceof Error ? importError.message : 'No se pudo importar el lead';
      setError(message);
    } finally {
      setSubmitting(false);
    }
  }

  const total = useMemo(() => items.length, [items]);

  return (
    <section style={{ display: 'grid', gap: '1rem' }}>
      <p>
        API base: <code>{API_BASE_URL}</code>
      </p>
      <form
        onSubmit={handleImportLead}
        style={{ display: 'grid', gap: '0.75rem', maxWidth: 640, padding: '1rem', border: '1px solid #ccc' }}
      >
        <h2 style={{ margin: 0 }}>Alta rápida (`POST /leads/import`)</h2>
        <label>
          Dominio
          <input
            type="text"
            value={domain}
            onChange={(event) => setDomain(event.target.value)}
            placeholder="ejemplo.com"
            style={{ width: '100%' }}
          />
        </label>
        <label>
          URL principal
          <input
            type="url"
            value={mainUrl}
            onChange={(event) => setMainUrl(event.target.value)}
            placeholder="https://ejemplo.com"
            style={{ width: '100%' }}
          />
        </label>
        <label>
          Source
          <input
            type="text"
            value={source}
            onChange={(event) => setSource(event.target.value)}
            style={{ width: '100%' }}
          />
        </label>
        <label>
          Score (0-100)
          <input
            type="number"
            min={0}
            max={100}
            value={score}
            onChange={(event) => setScore(event.target.value)}
            style={{ width: '100%' }}
          />
        </label>
        <button type="submit" disabled={submitting}>
          {submitting ? 'Importando...' : 'Importar lead'}
        </button>
      </form>
      {loading && <p>Cargando leads...</p>}
      {error && !loading && <p style={{ color: '#b91c1c' }}>Error: {error}</p>}
      {!loading && !error && (
        <>
          <p>
            Total: <strong>{total}</strong>
          </p>
          <table style={{ borderCollapse: 'collapse', width: '100%' }}>
            <thead>
              <tr>
                <th align="left">ID</th>
                <th align="left">Dominio</th>
                <th align="left">Estado</th>
                <th align="left">Score</th>
              </tr>
            </thead>
            <tbody>
              {items.map((lead) => (
                <tr key={lead.id}>
                  <td>{lead.id}</td>
                  <td>
                    <a href={lead.mainUrl} target="_blank" rel="noreferrer">
                      {lead.domain}
                    </a>
                  </td>
                  <td>{lead.status}</td>
                  <td>{lead.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </section>
  );
}
