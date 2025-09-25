import { useState, useRef } from "react";
import Draggable from "react-draggable";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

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

interface PDFViewerProps {
  pdfUrl?: File | string;
  textFields: TextField[];
  onTextFieldUpdate: (id: string, updates: Partial<TextField>) => void;
  onTextFieldMove: (id: string, x: number, y: number) => void;
  currentFontSettings: {
    fontFamily: string;
    fontSize: number;
    color: string;
    isBold: boolean;
  };
}

export default function PDFViewer({
  pdfUrl,
  textFields,
  onTextFieldUpdate,
  onTextFieldMove,
  currentFontSettings
}: PDFViewerProps) {
  const [selectedField, setSelectedField] = useState<string | null>(null);
  const [numPages, setNumPages] = useState<number | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleTextChange = (fieldId: string, value: string) => {
    // Apply current font settings only to newly typed characters
    onTextFieldUpdate(fieldId, { 
      value,
      ...currentFontSettings
    });
  };

  const handleFieldClick = (fieldId: string) => {
    setSelectedField(fieldId);
    console.log('Field selected:', fieldId);
  };

  const handleDragStop = (fieldId: string, e: any, data: any) => {
    onTextFieldMove(fieldId, data.x, data.y);
    console.log('Field moved:', fieldId, 'to position:', data.x, data.y);
  };

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    console.log('PDF loaded with', numPages, 'pages');
  };

  const onDocumentLoadError = (error: Error) => {
    console.error('Error loading PDF:', error);
  };

  return (
    <Card className="flex-1 h-full min-h-[600px] bg-white relative overflow-auto">
      <div ref={canvasRef} className="relative w-full h-full">
        {/* PDF Background */}
        {pdfUrl ? (
          <div className="w-full h-full bg-white relative">
            <Document
              file={pdfUrl}
              onLoadSuccess={onDocumentLoadSuccess}
              onLoadError={onDocumentLoadError}
              loading={
                <div className="w-full h-full flex items-center justify-center bg-gray-50">
                  <div className="text-center text-muted-foreground">
                    <p className="text-lg font-medium">Loading PDF...</p>
                  </div>
                </div>
              }
              error={
                <div className="w-full h-full flex items-center justify-center bg-red-50 border-2 border-red-200">
                  <div className="text-center text-red-600">
                    <p className="text-lg font-medium">Error loading PDF</p>
                    <p className="text-sm">Please check the file and try again</p>
                  </div>
                </div>
              }
              noData={
                <div className="w-full h-full flex items-center justify-center bg-gray-50">
                  <div className="text-center text-muted-foreground">
                    <p className="text-lg font-medium">No PDF data</p>
                  </div>
                </div>
              }
            >
              <Page 
                pageNumber={pageNumber} 
                width={800}
                renderTextLayer={false}
                renderAnnotationLayer={false}
              />
            </Document>
            
            {numPages && numPages > 1 && (
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-md">
                <p className="text-sm text-gray-600">
                  Page {pageNumber} of {numPages}
                </p>
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => setPageNumber(prev => Math.max(1, prev - 1))}
                    disabled={pageNumber <= 1}
                    className="px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 disabled:opacity-50 rounded"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setPageNumber(prev => Math.min(numPages, prev + 1))}
                    disabled={pageNumber >= numPages}
                    className="px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 disabled:opacity-50 rounded"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="w-full h-full bg-gray-50 border-2 border-dashed border-gray-300 flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <p className="text-lg font-medium">Upload a PDF to get started</p>
              <p className="text-sm">Fillable fields will appear as interactive text areas</p>
            </div>
          </div>
        )}

        {/* Draggable Text Fields */}
        {textFields.map((field) => (
          <Draggable
            key={field.id}
            position={{ x: field.x, y: field.y }}
            onStop={(e, data) => handleDragStop(field.id, e, data)}
            handle={`.drag-handle-${field.id}`}
          >
            <div
              className={`absolute group ${selectedField === field.id ? 'z-10' : 'z-0'}`}
              style={{ width: field.width, height: field.height }}
            >
              {/* Drag Handle */}
              <div
                className={`drag-handle-${field.id} absolute -top-2 -left-2 w-4 h-4 bg-primary border-2 border-white rounded-sm cursor-move opacity-0 group-hover:opacity-100 transition-opacity`}
                data-testid={`drag-handle-${field.id}`}
              />
              
              {/* Text Field */}
              {field.type === 'textarea' ? (
                <Textarea
                  value={field.value}
                  onChange={(e) => handleTextChange(field.id, e.target.value)}
                  onClick={() => handleFieldClick(field.id)}
                  className={`w-full h-full resize-none border-2 ${
                    selectedField === field.id ? 'border-primary' : 'border-gray-300'
                  } hover:border-primary/50 transition-colors`}
                  style={{
                    fontFamily: field.fontFamily,
                    fontSize: `${field.fontSize}px`,
                    color: field.color,
                    fontWeight: field.isBold ? 'bold' : 'normal'
                  }}
                  data-testid={`textarea-${field.id}`}
                  placeholder="Enter text..."
                />
              ) : (
                <Input
                  value={field.value}
                  onChange={(e) => handleTextChange(field.id, e.target.value)}
                  onClick={() => handleFieldClick(field.id)}
                  className={`w-full h-full border-2 ${
                    selectedField === field.id ? 'border-primary' : 'border-gray-300'
                  } hover:border-primary/50 transition-colors`}
                  style={{
                    fontFamily: field.fontFamily,
                    fontSize: `${field.fontSize}px`,
                    color: field.color,
                    fontWeight: field.isBold ? 'bold' : 'normal'
                  }}
                  data-testid={`input-${field.id}`}
                  placeholder="Enter text..."
                />
              )}
            </div>
          </Draggable>
        ))}
      </div>
    </Card>
  );
}