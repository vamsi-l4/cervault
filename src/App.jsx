// src/App.jsx
import React from 'react';
import CertForm from './components/CertForm';
import CertList from './components/CertList';
import './App.css';

export default function App() {
  return (
    <div className="app-container">
      <div className="app-content">
        <h1 className="app-title">CertVault — Showcase</h1>
        <CertForm />
        <hr className="app-hr" />
        <CertList />
      </div>
    </div>
  );
}
