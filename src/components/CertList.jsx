import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './CertList.css';

export default function CertList() {
  const [certs, setCerts] = useState([]);
  const API = 'https://minimongodb-c5tx.onrender.com/api/certs';

  useEffect(() => {
    axios.get(API).then(res => setCerts(res.data)).catch(err => console.error(err));
  }, []);

  return (
    <div className="cert-list">
      <h2 className="cert-list-title">All Certificates</h2>
      {certs.map(c => (
        <div key={c._id} className="cert-item">
          <h3 className="cert-title">
            {c.title}
            {c.verified && <span className="cert-verified">✅</span>}
          </h3>
          <p className="cert-issuer">Issuer: {c.issuer}</p>
          <p>Link: <a href={c.publicUrl} target="_blank" rel="noreferrer" className="cert-link">Open</a></p>
          <p>Share: <code className="cert-share">https://your-frontend.com/c/{c.shortId}</code></p>
        </div>
      ))}
    </div>
  );
}
