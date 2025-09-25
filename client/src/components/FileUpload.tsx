import { useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, FileText } from "lucide-react";

interface FileUploadProps {
  onFileUpload: (file: File) => void;
  accept?: string;
  maxSize?: number; // in MB
}

export default function FileUpload({
  onFileUpload,
  accept = ".pdf,.docx",
  maxSize = 50
}: FileUploadProps) {
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const files = Array.from(e.dataTransfer.files);
    const file = files[0];
    
    if (file && validateFile(file)) {
      onFileUpload(file);
      console.log('File dropped and uploaded:', file.name);
    }
  }, [onFileUpload]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && validateFile(file)) {
      onFileUpload(file);
      console.log('File selected and uploaded:', file.name);
    }
  };

  const validateFile = (file: File): boolean => {
    // Check file size
    if (file.size > maxSize * 1024 * 1024) {
      alert(`File size must be less than ${maxSize}MB`);
      return false;
    }

    // Check file type
    const extension = file.name.toLowerCase().split('.').pop();
    const allowedExtensions = accept.split(',').map(ext => ext.trim().replace('.', ''));
    
    if (!extension || !allowedExtensions.includes(extension)) {
      alert(`Please upload a file with one of these extensions: ${accept}`);
      return false;
    }

    return true;
  };

  return (
    <Card 
      className="border-2 border-dashed border-gray-300 hover:border-primary/50 transition-colors cursor-pointer"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      data-testid="file-upload-area"
    >
      <CardContent className="p-8">
        <div className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
            <FileText className="w-8 h-8 text-primary" />
          </div>
          
          <div className="space-y-2">
            <h3 className="text-lg font-medium">Upload Fillable Document</h3>
            <p className="text-sm text-muted-foreground">
              Drag and drop your PDF or Word document here, or click to browse
            </p>
            <p className="text-xs text-muted-foreground">
              Supports: {accept} • Max size: {maxSize}MB
            </p>
          </div>

          <div className="relative inline-block">
            <Button 
              type="button"
              variant="outline" 
              className="hover-elevate"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <Upload className="w-4 h-4 mr-2" />
              Choose File
            </Button>
            <input
              type="file"
              accept={accept}
              onChange={handleFileInput}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              data-testid="file-input"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}