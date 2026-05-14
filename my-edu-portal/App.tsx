import React, { useState, useCallback } from 'react';
import { Upload, FileText, Download, CheckCircle } from 'lucide-react';

interface Material {
  id: number;
  title: string;
  type: string;
  size: string;
}

const App = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  // Демо-дані для списку матеріалів
  const materials: Material[] = [
    { id: 1, title: "Основи React 19.pdf", type: "PDF", size: "2.4 MB" },
    { id: 2, title: "Курс Azure Static Web Apps.mp4", type: "Video", size: "45 MB" },
  ];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    setFiles(prev => [...prev, ...droppedFiles]);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold text-blue-600">EduPortal</h1>
          <nav className="space-x-4">
            <button className="text-gray-600 hover:text-blue-600">Матеріали</button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition">
              Мій кабінет
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        {/* Upload Section */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Завантажити нові матеріали</h2>
          <div
            onDragOver={handleDragOver}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors ${
              isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 bg-white'
            }`}
          >
            <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <p className="text-lg text-gray-600">
              Перетягніть файли сюди або <span className="text-blue-600 cursor-pointer">виберіть на комп'ютері</span>
            </p>
            <p className="text-sm text-gray-400 mt-2">Максимальний розмір файлу: 50MB</p>
            
            {files.length > 0 && (
              <div className="mt-6 text-left max-w-md mx-auto">
                <p className="text-sm font-medium mb-2">Файли до завантаження:</p>
                {files.map((f, i) => (
                  <div key={i} className="flex items-center text-sm bg-green-50 text-green-700 p-2 rounded mb-1">
                    <CheckCircle className="h-4 w-4 mr-2" /> {f.name}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Materials List */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Доступні матеріали</h2>
          <div className="grid gap-4">
            {materials.map((item) => (
              <div key={item.id} className="bg-white p-4 rounded-lg border flex items-center justify-between hover:shadow-md transition">
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-blue-100 rounded text-blue-600">
                    <FileText size={24} />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-800">{item.title}</h3>
                    <p className="text-xs text-gray-500">{item.type} • {item.size}</p>
                  </div>
                </div>
                <button className="p-2 text-gray-400 hover:text-blue-600 transition">
                  <Download size={20} />
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;