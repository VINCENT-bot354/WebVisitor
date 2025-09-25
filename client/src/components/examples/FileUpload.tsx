import FileUpload from '../FileUpload';

export default function FileUploadExample() {
  const handleFileUpload = (file: File) => {
    console.log('File uploaded:', file.name, 'Size:', file.size, 'Type:', file.type);
  };

  return (
    <div className="max-w-md">
      <FileUpload
        onFileUpload={handleFileUpload}
        accept=".pdf,.docx"
        maxSize={50}
      />
    </div>
  );
}