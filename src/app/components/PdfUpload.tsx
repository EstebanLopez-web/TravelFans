import { Upload, X, Info, FileText } from 'lucide-react';
import { useState, useRef } from 'react';

interface PdfUploadProps {
  currentPdf: string;
  onPdfChange: (pdfUrl: string) => void;
  label?: string;
  maxFileSize?: number;
}

export function PdfUpload({
  currentPdf,
  onPdfChange,
  label = 'PDF del paquete',
  maxFileSize = 4 * 1024 * 1024
}: PdfUploadProps) {
  const [preview, setPreview] = useState<string>(currentPdf);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      alert('Por favor selecciona un archivo PDF válido');
      return;
    }

    if (file.size > maxFileSize) {
      alert(`El PDF no debe superar ${Math.round(maxFileSize / (1024 * 1024))}MB. Si es más grande, sube el archivo a Google Drive/Dropbox y pega el link abajo.`);
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      setPreview(result);
      onPdfChange(result);
    };
    reader.readAsDataURL(file);
  };

  const handleRemove = () => {
    setPreview('');
    onPdfChange('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleUrlChange = (url: string) => {
    setPreview(url);
    onPdfChange(url);
  };

  const isDataUrl = preview.startsWith('data:');

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="block text-gray-700 text-xs md:text-sm font-medium">{label}</label>
        <div className="flex items-center gap-1 text-xs text-gray-500 bg-blue-50 px-2 py-1 rounded">
          <Info className="w-3 h-3" />
          <span>Máx. {Math.round(maxFileSize / (1024 * 1024))}MB</span>
        </div>
      </div>

      {preview && (
        <div className="flex items-center justify-between gap-3 p-3 rounded-lg border-2 border-gray-200 bg-gray-50">
          <div className="flex items-center gap-2 min-w-0">
            <FileText className="w-5 h-5 text-[#a855f7] flex-shrink-0" />
            <a
              href={preview}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#a855f7] hover:underline truncate"
            >
              {isDataUrl ? 'Ver PDF cargado' : preview}
            </a>
          </div>
          <button
            onClick={handleRemove}
            className="w-7 h-7 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors flex-shrink-0"
            type="button"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border-2 border-[#a855f7] text-[#a855f7] rounded-lg hover:bg-purple-50 transition-colors text-sm"
        >
          <Upload className="w-4 h-4" />
          Subir PDF desde dispositivo
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      <div>
        <label className="block text-gray-600 text-xs mb-1">O ingresa un link (Drive, Dropbox, etc.):</label>
        <input
          type="text"
          value={isDataUrl ? '' : preview}
          onChange={(e) => handleUrlChange(e.target.value)}
          placeholder="https://ejemplo.com/itinerario.pdf"
          className="w-full px-3 md:px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-[#a855f7] focus:outline-none text-sm md:text-base"
        />
      </div>
    </div>
  );
}