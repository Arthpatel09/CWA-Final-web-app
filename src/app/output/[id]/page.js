'use client';
import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

/**
 * Dynamic page for displaying the contents of a previously saved
 * Escape Room session. Fetches the record from the back‑end API
 * based on the id supplied in the URL and renders a simple summary
 * for the viewer. This demonstrates the concept of a serverless
 * function creating dynamic pages on demand, akin to a lambda
 * function in a cloud environment.
 */
export default function OutputDetailsPage() {
  const params = useParams();
  const { id } = params || {};
  const [record, setRecord] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    async function fetchRecord() {
      try {
        const res = await fetch(`/api/outputs/${id}`);
        if (!res.ok) {
          throw new Error(`Error ${res.status}`);
        }
        const data = await res.json();
        setRecord(data);
      } catch (err) {
        setError('Unable to load record');
      }
    }
    fetchRecord();
  }, [id]);

  if (error) {
    return (
      <div className="container">
        <h1>Output Details</h1>
        <p>{error}</p>
      </div>
    );
  }
  if (!record) {
    return (
      <div className="container">
        <h1>Output Details</h1>
        <p>Loading…</p>
      </div>
    );
  }
  return (
    <div className="container">
      <h1>Output Details</h1>
      <p>
        <strong>Session date:</strong> {new Date(record.date).toLocaleString()}
      </p>
      <h2>Tasks Completed</h2>
      <ul>
        {record.tasks.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <h2>User Inputs</h2>
      {Object.entries(record.inputs || {}).map(([k, v]) => (
        <div key={k} style={{ marginBottom: '1rem' }}>
          <h3>{k}</h3>
          <pre
            style={{
              background: '#f9f9f9',
              border: '1px solid #ccc',
              padding: '0.5rem',
              whiteSpace: 'pre-wrap',
            }}
          >
            {String(v)}
          </pre>
        </div>
      ))}
    </div>
  );
}