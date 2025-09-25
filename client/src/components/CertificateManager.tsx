import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Plus, X, Download, FileText } from "lucide-react";

interface Certificate {
  id: string;
  name: string;
  fieldsCount: number;
  status: 'empty' | 'partial' | 'complete';
}

interface CertificateManagerProps {
  certificates: Certificate[];
  activeCertificateId: string;
  onCertificateSelect: (id: string) => void;
  onCertificateAdd: () => void;
  onCertificateDelete: (id: string) => void;
  onDownloadAll: () => void;
}

export default function CertificateManager({
  certificates,
  activeCertificateId,
  onCertificateSelect,
  onCertificateAdd,
  onCertificateDelete,
  onDownloadAll
}: CertificateManagerProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'complete': return 'bg-green-100 text-green-800 border-green-200';
      case 'partial': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-600 border-gray-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'complete': return 'Complete';
      case 'partial': return 'In Progress';
      default: return 'Empty';
    }
  };

  const handleDelete = (id: string) => {
    if (certificates.length > 1) {
      onCertificateDelete(id);
      setShowDeleteConfirm(null);
      console.log('Certificate deleted:', id);
    }
  };

  return (
    <Card className="w-64 h-fit">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center justify-between text-lg">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Certificates
          </div>
          <Badge variant="secondary" className="text-xs">
            {certificates.length}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Certificate Tabs */}
        <Tabs value={activeCertificateId} onValueChange={onCertificateSelect}>
          <TabsList className="w-full flex-col h-auto p-1">
            {certificates.map((cert) => (
              <div key={cert.id} className="w-full relative group">
                <TabsTrigger
                  value={cert.id}
                  className="w-full justify-between data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  data-testid={`tab-certificate-${cert.id}`}
                >
                  <span className="truncate">{cert.name}</span>
                  <Badge 
                    variant="outline" 
                    className={`text-xs ml-2 ${getStatusColor(cert.status)}`}
                  >
                    {getStatusText(cert.status)}
                  </Badge>
                </TabsTrigger>
                
                {/* Delete Button */}
                {certificates.length > 1 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute -top-1 -right-1 w-5 h-5 p-0 opacity-0 group-hover:opacity-100 bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowDeleteConfirm(cert.id);
                    }}
                    data-testid={`button-delete-${cert.id}`}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                )}
              </div>
            ))}
          </TabsList>

          {/* Certificate Content */}
          {certificates.map((cert) => (
            <TabsContent key={cert.id} value={cert.id} className="mt-4">
              <div className="space-y-3">
                <div className="text-sm text-muted-foreground">
                  <p><strong>Name:</strong> {cert.name}</p>
                  <p><strong>Fields:</strong> {cert.fieldsCount}</p>
                  <p><strong>Status:</strong> {getStatusText(cert.status)}</p>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Add Certificate Button */}
        <Button 
          onClick={onCertificateAdd}
          variant="outline" 
          className="w-full h-8"
          data-testid="button-add-certificate"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Certificate
        </Button>

        {/* Download All Button */}
        <Button 
          onClick={onDownloadAll}
          className="w-full h-8"
          data-testid="button-download-all"
          disabled={certificates.length === 0}
        >
          <Download className="w-4 h-4 mr-2" />
          Download All
        </Button>

        {/* Delete Confirmation */}
        {showDeleteConfirm && (
          <Card className="border-destructive">
            <CardContent className="p-4">
              <p className="text-sm mb-3">Delete this certificate?</p>
              <div className="flex gap-2">
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDelete(showDeleteConfirm)}
                  data-testid="button-confirm-delete"
                >
                  Delete
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowDeleteConfirm(null)}
                  data-testid="button-cancel-delete"
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}