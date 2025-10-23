import React, { useState } from 'react';
import axios from 'axios';
import './CertForm.css';

export default function CertForm() {
  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [publicUrl, setPublicUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const API = 'https://minimongodb-c5tx.onrender.com/api/certs';

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(API, { title, issuer, publicUrl });
      alert('Saved! ShortId: ' + res.data.shortId);
      setTitle(''); setIssuer(''); setPublicUrl('');
    } catch (err) {
      console.error(err);
      alert('Error saving');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="cert-form">
      <div className="form-group">
        <label className="form-label">Title</label>
        <input
          className="form-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          placeholder="Enter certificate title"
        />
      </div>
      <div className="form-group">
        <label className="form-label">Issuer</label>
        <input
          className="form-input"
          value={issuer}
          onChange={(e) => setIssuer(e.target.value)}
          placeholder="Enter issuer name"
        />
      </div>
      <div className="form-group">
        <label className="form-label">Public URL (drive/link)</label>
        <input
          className="form-input"
          value={publicUrl}
          onChange={(e) => setPublicUrl(e.target.value)}
          required
          placeholder="Enter public URL"
        />
      </div>
      <button type="submit" disabled={loading} className="form-button">
        {loading ? 'Saving...' : 'Save Certificate'}
      </button>
    </form>
  );
}
