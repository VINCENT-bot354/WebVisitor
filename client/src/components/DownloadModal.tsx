import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { Download, FileText, Archive, CheckCircle } from "lucide-react";

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  certificateCount: number;
  onDownload: (format: 'individual' | 'zip') => void;
}

export default function DownloadModal({
  isOpen,
  onClose,
  certificateCount,
  onDownload
}: DownloadModalProps) {
  const [selectedFormat, setSelectedFormat] = useState<'individual' | 'zip'>('individual');
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadComplete, setDownloadComplete] = useState(false);

  const handleDownload = async () => {
    setIsDownloading(true);
    setDownloadProgress(0);
    
    // Simulate download progress
    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        const newProgress = prev + Math.random() * 20;
        if (newProgress >= 100) {
          clearInterval(interval);
          setIsDownloading(false);
          setDownloadComplete(true);
          setTimeout(() => {
            setDownloadComplete(false);
            setDownloadProgress(0);
            onClose();
          }, 2000);
          return 100;
        }
        return newProgress;
      });
    }, 200);

    console.log(`Download started: ${selectedFormat} format for ${certificateCount} certificates`);
    onDownload(selectedFormat);
  };

  const handleClose = () => {
    if (!isDownloading) {
      setDownloadProgress(0);
      setDownloadComplete(false);
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md" data-testid="download-modal">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Download className="w-5 h-5" />
            Download Certificates
          </DialogTitle>
        </DialogHeader>

        {!isDownloading && !downloadComplete && (
          <div className="space-y-6">
            {/* Download Options */}
            <Card>
              <CardContent className="p-4">
                <RadioGroup
                  value={selectedFormat}
                  onValueChange={(value) => setSelectedFormat(value as 'individual' | 'zip')}
                  className="space-y-4"
                >
                  <div className="flex items-start space-x-3">
                    <RadioGroupItem value="individual" id="individual" className="mt-1" />
                    <div className="flex-1 space-y-1">
                      <Label htmlFor="individual" className="flex items-center gap-2 cursor-pointer">
                        <FileText className="w-4 h-4" />
                        Individual Files
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Download each certificate as a separate PDF file
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <RadioGroupItem value="zip" id="zip" className="mt-1" />
                    <div className="flex-1 space-y-1">
                      <Label htmlFor="zip" className="flex items-center gap-2 cursor-pointer">
                        <Archive className="w-4 h-4" />
                        ZIP Archive
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Download all certificates in a single ZIP file
                      </p>
                    </div>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Summary */}
            <div className="text-sm text-muted-foreground text-center">
              Ready to download <strong>{certificateCount}</strong> certificate{certificateCount !== 1 ? 's' : ''}
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={handleClose} data-testid="button-cancel-download">
                Cancel
              </Button>
              <Button onClick={handleDownload} data-testid="button-start-download">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
          </div>
        )}

        {/* Download Progress */}
        {isDownloading && (
          <div className="space-y-4">
            <div className="text-center">
              <p className="text-sm font-medium">Preparing download...</p>
              <p className="text-xs text-muted-foreground">
                Processing {certificateCount} certificate{certificateCount !== 1 ? 's' : ''}
              </p>
            </div>
            <Progress value={downloadProgress} className="w-full" data-testid="download-progress" />
            <div className="text-center text-xs text-muted-foreground">
              {Math.round(downloadProgress)}% complete
            </div>
          </div>
        )}

        {/* Download Complete */}
        {downloadComplete && (
          <div className="text-center space-y-4">
            <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
            <div>
              <p className="font-medium">Download Complete!</p>
              <p className="text-sm text-muted-foreground">
                Your certificates have been downloaded successfully.
              </p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}