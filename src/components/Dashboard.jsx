import React, { useState } from 'react';
import ScrapeForm from './ScrapeForm';

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem('APP_USER') || '{}');
  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Scraper Dashboard</h3>
        <div>
          <span className="me-3">Hello, {user.name || user.email}</span>
          <button className="btn btn-outline-danger btn-sm" onClick={() => { localStorage.clear(); window.location.href='/' }}>Logout</button>
        </div>
      </div>

      <ScrapeForm />
    </div>
  );
}
