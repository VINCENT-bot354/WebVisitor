import CertificateManager from '../CertificateManager';
import { useState } from 'react';

export default function CertificateManagerExample() {
  const [certificates, setCertificates] = useState([
    { id: '1', name: 'Certificate 1', fieldsCount: 3, status: 'complete' as const },
    { id: '2', name: 'Certificate 2', fieldsCount: 3, status: 'partial' as const },
    { id: '3', name: 'Certificate 3', fieldsCount: 3, status: 'empty' as const }
  ]);
  
  const [activeCertificateId, setActiveCertificateId] = useState('1');

  const handleAdd = () => {
    const newId = (certificates.length + 1).toString();
    setCertificates(prev => [...prev, {
      id: newId,
      name: `Certificate ${newId}`,
      fieldsCount: 3,
      status: 'empty' as const
    }]);
    setActiveCertificateId(newId);
    console.log('Certificate added');
  };

  const handleDelete = (id: string) => {
    setCertificates(prev => prev.filter(cert => cert.id !== id));
    if (activeCertificateId === id) {
      setActiveCertificateId(certificates[0]?.id || '');
    }
    console.log('Certificate deleted:', id);
  };

  const handleDownloadAll = () => {
    console.log('Download all triggered');
  };

  return (
    <CertificateManager
      certificates={certificates}
      activeCertificateId={activeCertificateId}
      onCertificateSelect={setActiveCertificateId}
      onCertificateAdd={handleAdd}
      onCertificateDelete={handleDelete}
      onDownloadAll={handleDownloadAll}
    />
  );
}