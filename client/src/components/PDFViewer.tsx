import { useState, useRef } from "react";
import Draggable from "react-draggable";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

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
  pdfUrl?: string;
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

  return (
    <Card className="flex-1 h-full min-h-[600px] bg-white relative overflow-auto">
      <div ref={canvasRef} className="relative w-full h-full">
        {/* PDF Background - placeholder for now */}
        {pdfUrl ? (
          <div className="w-full h-full bg-white border-2 border-dashed border-gray-300 flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <p className="text-lg font-medium">PDF Viewer</p>
              <p className="text-sm">PDF: {pdfUrl}</p>
              <p className="text-xs mt-2">In production, this would render the actual PDF</p>
            </div>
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