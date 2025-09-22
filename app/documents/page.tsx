"use client"

import { Button } from "@/components/ui/button"
import { Upload, FileText, Trash2 } from "lucide-react"
import { useRef, useState, useEffect } from "react"

export default function DocumentsPage() {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [documents, setDocuments] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const handleUpload = () => {
    fileInputRef.current?.click()
  }

  const listDocuments = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/documents/list')
      const result = await response.json()
      
      if (result.success) {
        setDocuments(result.documents)
        console.log('Documents:', result.documents)
      } else {
        console.error('Failed to list documents:', result.error)
      }
    } catch (error) {
      console.error('Failed to list documents:', error)
    } finally {
      setLoading(false)
    }
  }

  const deleteDocument = async (documentId: string) => {
    try {
      const response = await fetch(`/api/documents/delete?documentId=${documentId}`, {
        method: 'DELETE',
      })
      
      const result = await response.json()
      
      if (result.success) {
        console.log('Document deleted:', result.result)
        // Refresh document list after deletion
        listDocuments()
      } else {
        console.error('Failed to delete document:', result.error)
      }
    } catch (error) {
      console.error('Failed to delete document:', error)
    }
  }

  useEffect(() => {
    listDocuments()
  }, [])

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    for (const file of Array.from(files)) {
      try {
        const formData = new FormData()
        formData.append('file', file)
        
        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        })
        
        const result = await response.json()
        
        if (result.success) {
          console.log(`Uploaded: ${file.name}`, result.result)
          // Refresh document list after upload
          listDocuments()
        } else {
          console.error(`Failed to upload ${file.name}:`, result.error)
        }
      } catch (error) {
        console.error(`Failed to upload ${file.name}:`, error)
      }
    }
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between mb-8 p-4 border border-dashed border-gray-200/60 rounded-xl bg-gradient-to-r from-transparent to-gray-50/30 shadow-sm hover:border-gray-300/70 hover:shadow-md transition-all duration-300">
        <div>
          <h1 className="text-3xl font-bold brand-text font-serif">Document Management</h1>
          <p className="text-[rgb(var(--text-secondary))] mt-2">
            AI-powered document processing and analysis across your portfolio
          </p>
        </div>
        <div className="flex space-x-3">
          <Button onClick={handleUpload} className="brand-primary text-white">
            <Upload className="h-4 w-4 mr-2" />
            Upload Documents
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            className="hidden"
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
          />
        </div>
      </div>

      {/* Documents List */}
      <div className="p-6 border border-gray-200/60 rounded-xl bg-white shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Documents</h2>
          <Button onClick={listDocuments} disabled={loading} variant="outline" size="sm">
            {loading ? 'Loading...' : 'Refresh'}
          </Button>
        </div>
        
        {loading ? (
          <div className="text-center py-8 text-gray-500">Loading documents...</div>
        ) : documents.length > 0 ? (
          <div className="space-y-3">
            {!!documents && documents.map((doc, index) => (
              <div key={doc.id || index} className="flex items-center p-3 border border-gray-100 rounded-lg hover:bg-gray-50">
                <FileText className="h-5 w-5 text-gray-400 mr-3" />
                <div className="flex-1">
                  <h3 className="font-medium text-sm">{doc.name || `Document ${index + 1}`}</h3>
                  <p className="text-xs text-gray-500">ID: {doc.id}</p>
                  {doc.created_at && (
                    <p className="text-xs text-gray-500">
                      Created: {new Date(doc.created_at).toLocaleDateString()}
                    </p>
                  )}
                </div>
                <Button
                  onClick={() => deleteDocument(doc.id)}
                  variant="outline"
                  size="sm"
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            No documents found. Upload some documents to get started.
          </div>
        )}
      </div>
    </div>
  )
}
