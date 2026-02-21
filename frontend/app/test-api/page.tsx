'use client';
import { useEffect, useState } from 'react';

// Read the API URL from an environment variable
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export default function TestApiPage() {
  const [message, setMessage] = useState('Connecting to backend...');
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    if (!API_BASE_URL) {
      setMessage('Error: NEXT_PUBLIC_API_BASE_URL is not set.');
      setStatus('error');
      return;
    }

    fetch(`${API_BASE_URL}/api/health`)
      .then(res => {
        if (!res.ok) throw new Error(`Server responded with ${res.status}`);
        return res.json();
      })
      .then(data => {
        setMessage(data.message);
        setStatus(data.status);
      })
      .catch(err => {
        setMessage(`Failed to fetch from backend: ${err.message}`);
        setStatus('error');
      });
  }, []);

  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>API Connection Test</h1>
      <p>Status: <strong style={{ color: status === 'ok' ? 'green' : 'red' }}>{status}</strong></p>
      <p>Message: <strong>{message}</strong></p>
    </main>
  );
}
