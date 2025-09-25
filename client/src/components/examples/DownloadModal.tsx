import DownloadModal from '../DownloadModal';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function DownloadModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  const handleDownload = (format: 'individual' | 'zip') => {
    console.log('Download format selected:', format);
  };

  return (
    <div className="p-4">
      <Button onClick={() => setIsOpen(true)}>
        Open Download Modal
      </Button>
      
      <DownloadModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        certificateCount={3}
        onDownload={handleDownload}
      />
    </div>
  );
}