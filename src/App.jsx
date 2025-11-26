
import React, { useState } from 'react';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000';

export default function App() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResponse(null);

    if (!url.trim()) {
      setError('Paste a video link from Instagram, Threads, or Facebook (Meta) to start.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${BACKEND_URL}/api/process-url`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ url })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Something went wrong. Try again.');
      }
      setResponse(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="logo">ReClip</div>
      <div className="card">
        <h1 className="hero-title">
          Repost smarter, not harder
          <span className="hero-gradient"> — ReClip</span>
        </h1>
        <p className="subtitle">
          Paste links to your Instagram Reels, Threads posts, or Facebook videos and plan how you&apos;ll repost them
          across your channels. Keep captions, credits, and ideas organized so your content works harder for you.
        </p>

        <form className="form" onSubmit={handleSubmit}>
          <input
            className="input"
            placeholder="https://www.instagram.com/reel/..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button className="button" type="submit" disabled={loading}>
            {loading ? 'Checking…' : 'Prep My Repost'}
          </button>
        </form>

        <div className="pill-row">
          <span className="pill">Instagram Reels</span>
          <span className="pill">Threads video</span>
          <span className="pill">Facebook (Meta)</span>
          <span className="pill">Caption planner</span>
        </div>

        {error && <div className="response" style={{ borderColor: 'rgba(248,113,113,0.6)', color: '#fecaca' }}>{error}</div>}
        {response && (
          <div className="response">
            <strong>Great! </strong>
            {response.message}
            <br />
            <span style={{ fontSize: '0.75rem', opacity: 0.85 }}>
              Tip: save this link, your planned caption, and who to credit in your notes before reposting.
            </span>
          </div>
        )}

        <div className="grid">
          <div className="feature">
            <div className="feature-title">SEO-ready landing page</div>
            Help people find you with clear headlines, fast loading, and keyword-rich copy for
            &ldquo;repost Instagram reels&rdquo; and &ldquo;Threads video repost&rdquo; searches.
          </div>
          <div className="feature">
            <div className="feature-title">AdSense-friendly layout</div>
            Clean, focused design with room for ad blocks, optimized for mobile users who paste links on the go.
          </div>
          <div className="feature">
            <div className="feature-title">Compliance first</div>
            Built to encourage legal reposting: only reuse videos you made or have written permission to share.
          </div>
        </div>

        <div className="badge">Built for creators & growth hackers</div>
        <p className="legal">
          ReClip does not download or store videos from Instagram, Threads, or any Meta platform. Always respect
          copyright, local laws, and each platform&apos;s Terms of Service. Only repost media you own or are licensed to use.
        </p>
      </div>

      <div className="footer">
        ReClip · Example starter site – customize branding, add analytics, and connect your own domain.
      </div>
    </div>
  );
}
