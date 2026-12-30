import React from 'react';
import { COMPANY_DOSSIERS } from '../data/companyDossiers';

interface CompanyOverviewProps {
  ticker: string;
}

export const CompanyDossier: React.FC<CompanyOverviewProps> = ({ ticker }) => {
  const dossier = COMPANY_DOSSIERS[ticker] || COMPANY_DOSSIERS['ABC'];

  return (
    <div className="company-clean-card">
      <div className="company-clean-image-wrap">
        <img 
          src={dossier.image} 
          alt={dossier.name} 
          className="company-clean-image" 
        />
        <div className="company-clean-tag">
          {dossier.ticker} • Business Operations
        </div>
      </div>

      <div className="company-clean-content">
        <h3 className="company-clean-title">{dossier.name}</h3>
        {dossier.paragraphs.map((para, idx) => (
          <p key={idx} className="company-clean-paragraph">
            {para}
          </p>
        ))}
      </div>
    </div>
  );
};
