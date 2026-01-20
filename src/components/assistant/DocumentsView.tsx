import { FileText, Calendar } from 'lucide-react';

interface Document {
  id: string;
  title: string;
  fileType: string;
  uploadDate: Date;
}

// Placeholder documents for demo
const documents: Document[] = [
  { id: '1', title: 'Договор поставки ООО "Вектор"', fileType: 'PDF', uploadDate: new Date() },
  { id: '2', title: 'Претензия по контракту #2847', fileType: 'DOCX', uploadDate: new Date(Date.now() - 86400000) },
  { id: '3', title: 'Анализ рисков — аренда', fileType: 'PDF', uploadDate: new Date(Date.now() - 172800000) },
  { id: '4', title: 'Дополнительное соглашение №3', fileType: 'PDF', uploadDate: new Date(Date.now() - 259200000) },
  { id: '5', title: 'Акт приёмки-передачи', fileType: 'PDF', uploadDate: new Date(Date.now() - 345600000) },
  { id: '6', title: 'Коммерческое предложение', fileType: 'DOCX', uploadDate: new Date(Date.now() - 432000000) },
];

const formatDate = (date: Date): string => {
  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

interface DocumentsViewProps {
  onDocumentClick?: (documentId: string) => void;
}

const DocumentsView = ({ onDocumentClick }: DocumentsViewProps) => {
  return (
    <div className="flex-1 flex flex-col p-8 overflow-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-light text-white mb-2">Документы</h1>
        <p className="text-[#888]">Загружайте, храните и анализируйте документы</p>
      </div>

      {/* Document Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {documents.map((doc) => (
          <button
            key={doc.id}
            onClick={() => onDocumentClick?.(doc.id)}
            className="group bg-[#222] hover:bg-[#2a2a2a] border border-[#333] hover:border-[#444] rounded-xl overflow-hidden transition-all text-left"
          >
            {/* Preview Thumbnail */}
            <div className="aspect-[4/3] bg-[#1a1a1a] flex items-center justify-center border-b border-[#333]">
              <FileText className="h-12 w-12 text-[#444] group-hover:text-[#555] transition-colors" />
            </div>
            
            {/* Card Content */}
            <div className="p-4">
              <h3 className="text-sm font-medium text-white truncate mb-2">
                {doc.title}
              </h3>
              <div className="flex items-center gap-3 text-xs text-[#666]">
                <span className="px-2 py-0.5 bg-[#2a2a2a] rounded text-[#888]">
                  {doc.fileType}
                </span>
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  <span>{formatDate(doc.uploadDate)}</span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Empty State (shown when no documents) */}
      {documents.length === 0 && (
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <FileText className="h-16 w-16 text-[#333] mb-4" />
          <h2 className="text-xl font-light text-white mb-2">Нет загруженных документов</h2>
          <p className="text-[#666] max-w-md">
            Загрузите документы через чат с ассистентом, и они появятся здесь
          </p>
        </div>
      )}
    </div>
  );
};

export default DocumentsView;
