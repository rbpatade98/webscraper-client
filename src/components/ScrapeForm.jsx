import React, { useState } from 'react';
import api from '../api';

export default function ScrapeForm() {
  const [url, setUrl] = useState('https://news.ycombinator.com/');
  const [selector, setSelector] = useState('.titlelink'); // sample selector for HN
  const [dynamic, setDynamic] = useState(false);
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const resp = await api.post('/api/scrape', { url, selector, dynamic });
      setItems(resp.data.items || []);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || 'Scrape failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="row g-2 align-items-center mb-3">
        <div className="col-md-6">
          <input className="form-control" value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://example.com" />
        </div>
        <div className="col-md-3">
          <input className="form-control" value={selector} onChange={e=>setSelector(e.target.value)} placeholder="CSS selector (.title, h1, .product)" />
        </div>
        <div className="col-auto form-check">
          <input className="form-check-input" type="checkbox" checked={dynamic} onChange={e=>setDynamic(e.target.checked)} id="dynamicCheck"/>
          <label className="form-check-label" htmlFor="dynamicCheck">Dynamic (JS)</label>
        </div>
        <div className="col-auto">
          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> : 'Fetch'}
          </button>
        </div>
        <div className="col-12 mt-2">
          <small className="text-muted">Tip: Try <code>https://news.ycombinator.com/</code> with selector <code>.titlelink</code></small>
        </div>
      </form>

      <div className="row">
        {items.length === 0 && !loading && <div className="col-12">No results yet.</div>}
        {items.map((it, idx) => (
          <div className="col-md-4 mb-3" key={idx}>
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h6 className="card-title">{it.text || it}</h6>
                {it.href && <a href={it.href} target="_blank" rel="noreferrer">Open link</a>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
