import FontControlPanel from '../FontControlPanel';
import { useState } from 'react';

export default function FontControlPanelExample() {
  const [fontSettings, setFontSettings] = useState({
    fontFamily: 'Inter',
    fontSize: 16,
    color: '#000000',
    isBold: false
  });

  const availableFonts = [
    'Inter', 'Arial', 'Helvetica', 'Times New Roman', 'Georgia', 
    'Courier New', 'Verdana', 'Comic Sans MS', 'Impact'
  ];

  const handleFontUpload = (file: File) => {
    console.log('Font uploaded:', file.name);
    // In real app, this would process the font file
  };

  return (
    <FontControlPanel
      fontSettings={fontSettings}
      availableFonts={availableFonts}
      onSettingsChange={setFontSettings}
      onFontUpload={handleFontUpload}
    />
  );
}