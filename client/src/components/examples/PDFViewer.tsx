import PDFViewer from '../PDFViewer';
import { useState } from 'react';

export default function PDFViewerExample() {
  const [textFields, setTextFields] = useState([
    {
      id: 'field1',
      x: 100,
      y: 150,
      width: 200,
      height: 40,
      value: 'John Doe',
      type: 'text' as const,
      fontFamily: 'Inter',
      fontSize: 16,
      color: '#000000',
      isBold: false
    },
    {
      id: 'field2',
      x: 100,
      y: 220,
      width: 150,
      height: 40,
      value: '2024-01-15',
      type: 'text' as const,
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
      value: 'Certificate description text here...',
      type: 'textarea' as const,
      fontFamily: 'Inter',
      fontSize: 14,
      color: '#333333',
      isBold: false
    }
  ]);

  const currentFontSettings = {
    fontFamily: 'Inter',
    fontSize: 16,
    color: '#000000',
    isBold: false
  };

  const handleTextFieldUpdate = (id: string, updates: any) => {
    setTextFields(prev => prev.map(field => 
      field.id === id ? { ...field, ...updates } : field
    ));
    console.log('Field updated:', id, updates);
  };

  const handleTextFieldMove = (id: string, x: number, y: number) => {
    setTextFields(prev => prev.map(field => 
      field.id === id ? { ...field, x, y } : field
    ));
    console.log('Field moved:', id, 'to', x, y);
  };

  return (
    <PDFViewer
      pdfUrl="sample-certificate.pdf"
      textFields={textFields}
      onTextFieldUpdate={handleTextFieldUpdate}
      onTextFieldMove={handleTextFieldMove}
      currentFontSettings={currentFontSettings}
    />
  );
}