import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";
import FontControlPanel from "./FontControlPanel";
import PDFViewer from "./PDFViewer";
import CertificateManager from "./CertificateManager";
import DownloadModal from "./DownloadModal";
import FileUpload from "./FileUpload";

interface TextField {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  value: string;
  type: 'text' | 'textarea';
  fontFamily: string;
  fontSize: number;
  color: string;
  isBold: boolean;
}

interface Certificate {
  id: string;
  name: string;
  fieldsCount: number;
  status: 'empty' | 'partial' | 'complete';
  textFields: TextField[];
}

export default function PDFBatchFiller() {
  const [darkMode, setDarkMode] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [showDownloadModal, setShowDownloadModal] = useState(false);

  // Font settings that apply to new text
  const [currentFontSettings, setCurrentFontSettings] = useState({
    fontFamily: 'Inter',
    fontSize: 16,
    color: '#000000',
    isBold: false
  });

  // Available fonts - would be populated from fonts folder
  const [availableFonts] = useState([
    'Inter', 'Arial', 'Helvetica', 'Times New Roman', 'Georgia', 
    'Courier New', 'Verdana', 'Comic Sans MS', 'Impact'
  ]);

  // Sample certificates with text fields
  const [certificates, setCertificates] = useState<Certificate[]>([
    {
      id: '1',
      name: 'Certificate 1',
      fieldsCount: 3,
      status: 'complete',
      textFields: [
        {
          id: 'field1',
          x: 100,
          y: 150,
          width: 200,
          height: 40,
          value: 'John Doe',
          type: 'text',
          fontFamily: 'Inter',
          fontSize: 18,
          color: '#000000',
          isBold: true
        },
        {
          id: 'field2',
          x: 100,
          y: 220,
          width: 150,
          height: 40,
          value: '2024-01-15',
          type: 'text',
          fontFamily: 'Inter',
          fontSize: 14,
          color: '#666666',
          isBold: false
        },
        {
          id: 'field3',
          x: 100,
          y: 300,
          width: 300,
          height: 80,
          value: 'Excellence in Software Development',
          type: 'textarea',
          fontFamily: 'Inter',
          fontSize: 14,
          color: '#333333',
          isBold: false
        }
      ]
    },
    {
      id: '2',
      name: 'Certificate 2',
      fieldsCount: 3,
      status: 'partial',
      textFields: [
        {
          id: 'field1',
          x: 100,
          y: 150,
          width: 200,
          height: 40,
          value: 'Jane Smith',
          type: 'text',
          fontFamily: 'Inter',
          fontSize: 18,
          color: '#000000',
          isBold: true
        },
        {
          id: 'field2',
          x: 100,
          y: 220,
          width: 150,
          height: 40,
          value: '',
          type: 'text',
          fontFamily: 'Inter',
          fontSize: 14,
          color: '#666666',
          isBold: false
        },
        {
          id: 'field3',
          x: 100,
          y: 300,
          width: 300,
          height: 80,
          value: '',
          type: 'textarea',
          fontFamily: 'Inter',
          fontSize: 14,
          color: '#333333',
          isBold: false
        }
      ]
    }
  ]);

  const [activeCertificateId, setActiveCertificateId] = useState('1');

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
    console.log('Dark mode toggled:', !darkMode);
  };

  // Handle file upload
  const handleFileUpload = (file: File) => {
    setUploadedFile(file);
    console.log('PDF uploaded:', file.name);
    // In real app, this would parse PDF fields and create text field overlays
  };

  // Handle font upload
  const handleFontUpload = (file: File) => {
    console.log('Font uploaded:', file.name);
    // In real app, this would add the font to the fonts folder and update available fonts
  };

  // Get active certificate
  const activeCertificate = certificates.find(cert => cert.id === activeCertificateId);

  // Handle text field updates
  const handleTextFieldUpdate = (fieldId: string, updates: Partial<TextField>) => {
    setCertificates(prev => prev.map(cert => 
      cert.id === activeCertificateId 
        ? {
            ...cert,
            textFields: cert.textFields.map(field => 
              field.id === fieldId ? { ...field, ...updates } : field
            )
          }
        : cert
    ));
  };

  // Handle text field movement
  const handleTextFieldMove = (fieldId: string, x: number, y: number) => {
    setCertificates(prev => prev.map(cert => 
      cert.id === activeCertificateId 
        ? {
            ...cert,
            textFields: cert.textFields.map(field => 
              field.id === fieldId ? { ...field, x, y } : field
            )
          }
        : cert
    ));
  };

  // Add new certificate
  const handleAddCertificate = () => {
    const newId = (certificates.length + 1).toString();
    const templateFields = activeCertificate?.textFields.map(field => ({
      ...field,
      value: '', // Empty values for new certificate
      id: `${field.id}_${newId}` // Unique IDs
    })) || [];

    setCertificates(prev => [...prev, {
      id: newId,
      name: `Certificate ${newId}`,
      fieldsCount: templateFields.length,
      status: 'empty' as const,
      textFields: templateFields
    }]);
    setActiveCertificateId(newId);
  };

  // Delete certificate
  const handleDeleteCertificate = (id: string) => {
    setCertificates(prev => prev.filter(cert => cert.id !== id));
    if (activeCertificateId === id) {
      const remaining = certificates.filter(cert => cert.id !== id);
      setActiveCertificateId(remaining[0]?.id || '');
    }
  };

  // Handle download
  const handleDownload = (format: 'individual' | 'zip') => {
    console.log(`Downloading ${certificates.length} certificates as ${format}`);
    // In real app, this would generate PDFs and trigger downloads
  };

  return (
    <div className={`min-h-screen bg-background ${darkMode ? 'dark' : ''}`}>
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">PDF Batch Filler</h1>
            <p className="text-sm text-muted-foreground">
              Fill and process multiple PDFs with custom formatting
            </p>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={toggleDarkMode}
            data-testid="button-theme-toggle"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto p-4">
        {!uploadedFile ? (
          // File Upload State
          <div className="max-w-2xl mx-auto mt-16">
            <FileUpload onFileUpload={handleFileUpload} />
          </div>
        ) : (
          // Main Interface
          <div className="flex gap-6 h-[calc(100vh-200px)]">
            {/* Left Sidebar - Font Controls */}
            <FontControlPanel
              fontSettings={currentFontSettings}
              availableFonts={availableFonts}
              onSettingsChange={setCurrentFontSettings}
              onFontUpload={handleFontUpload}
            />

            {/* Center - PDF Viewer */}
            <PDFViewer
              pdfUrl={uploadedFile?.name}
              textFields={activeCertificate?.textFields || []}
              onTextFieldUpdate={handleTextFieldUpdate}
              onTextFieldMove={handleTextFieldMove}
              currentFontSettings={currentFontSettings}
            />

            {/* Right Sidebar - Certificate Manager */}
            <CertificateManager
              certificates={certificates}
              activeCertificateId={activeCertificateId}
              onCertificateSelect={setActiveCertificateId}
              onCertificateAdd={handleAddCertificate}
              onCertificateDelete={handleDeleteCertificate}
              onDownloadAll={() => setShowDownloadModal(true)}
            />
          </div>
        )}
      </div>

      {/* Download Modal */}
      <DownloadModal
        isOpen={showDownloadModal}
        onClose={() => setShowDownloadModal(false)}
        certificateCount={certificates.length}
        onDownload={handleDownload}
      />
    </div>
  );
}