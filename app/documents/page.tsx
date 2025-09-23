"use client"
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { RagieService, RagiePartition, RagieApiResponse } from '@/services/ragie'


export default function DocumentsPage() {
  const router = useRouter()
  const [partitions, setPartitions] = useState<RagiePartition[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [newPartitionName, setNewPartitionName] = useState('')
  const [creating, setCreating] = useState(false)
  
  useEffect(() => {
    const fetchPartitions = async () => {
      try {
        setLoading(true)
        const result: RagieApiResponse = await RagieService.getPartitions();
        console.log(result);
        if (result.success && result.data) {
          setPartitions(result.data.partitions);
        }
      } catch (error) {
        console.error('Error fetching partitions:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchPartitions()
  }, [])

  const handleCreatePartition = async () => {
    if (!newPartitionName.trim()) return
    
    try {
      setCreating(true)
      const result = await RagieService.createPartition(newPartitionName.trim()?.toLowerCase())
      
      if (result.success) {
        // Refresh the partitions list
        const updatedResult = await RagieService.getPartitions()
        if (updatedResult.success && updatedResult.data) {
          setPartitions(updatedResult.data.partitions)
        }
        setShowModal(false)
        setNewPartitionName('')
      } else {
        console.error('Failed to create partition:', result.error)
      }
    } catch (error) {
      console.error('Error creating partition:', error)
    } finally {
      setCreating(false)
    }
  }

  const handleFolderClick = (folderName: string) => {
    router.push(`/documents/${encodeURIComponent(folderName)}`)
  }

  return (
    <div className="space-y-6 p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Folders</h1>
        <p className="text-gray-600 mt-2">Manage your document folders</p>
      </div>
      
      {loading ? (
        <div className="flex justify-center items-center mt-20">
          <div className="flex flex-col items-center space-y-4">
            {/* Loading Spinner */}
            <div className="w-16 h-16 border-4 border-gray-200 border-t-[#4ec1f5] rounded-full animate-spin"></div>
            <p className="text-gray-600 text-sm">Loading folders...</p>
          </div>
        </div>
      ) : (
        <div className="flex gap-20 mt-10">
          {partitions.map((item) => (
            <div
              key={item.id}
              onClick={() => handleFolderClick(item.name)}
              className="group cursor-pointer text-center"
            >
              <div className="flex flex-col items-center">
                {/* Large Folder Icon */}
                <div className="w-20 h-20 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="80"
                    height="120"
                    viewBox="0 0 24 24"
                    fill="#4ec1f5"
                    stroke="#4ec1f5"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>
                  </svg>
                </div>
                
                {/* Folder Name */}
                <h3 className="capitalize font-medium text-gray-900 text-sm group-hover:text-blue-700 transition-colors duration-200 truncate max-w-full">
                  {item.name}
                </h3>
              </div>
            </div>
          ))}
          
          {/* Create Folder Button */}
          <div
            onClick={() => setShowModal(true)}
            className="group cursor-pointer text-center"
          >
            <div className="flex flex-col items-center">
              {/* Large Folder Plus Icon */}
              <div className="w-20 h-20 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="80"
                  height="120"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#4ec1f5"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="group-hover:stroke-[#3ba8d4] transition-colors duration-200"
                >
                  <path d="M12 10v6"/>
                  <path d="M9 13h6"/>
                  <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>
                </svg>
              </div>
              
              {/* Create Folder Text */}
              <h3 className="capitalize font-medium text-gray-900 text-sm group-hover:text-blue-700 transition-colors duration-200 truncate max-w-full">
                Create Folder
              </h3>
            </div>
          </div>
        </div>
      )}

      {/* Create Partition Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-[#0000004D] bg-opacity-10 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 max-w-md mx-4">
            <div className="flex items-center gap-3 mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#4ec1f5"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>
              </svg>
              <h2 className="text-xl font-semibold text-gray-900">Create New Folder</h2>
            </div>
            
            <div className="mb-6">
              <label htmlFor="folderName" className="block text-sm font-medium text-gray-700 mb-2">
                Folder Name
              </label>
              <input
                type="text"
                id="folderName"
                value={newPartitionName}
                onChange={(e) => setNewPartitionName(e.target.value)}
                placeholder="Enter folder name"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4ec1f5] focus:border-transparent"
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleCreatePartition()
                  }
                }}
              />
            </div>
            
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => {
                  setShowModal(false)
                  setNewPartitionName('')
                }}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors duration-200"
                disabled={creating}
              >
                Cancel
              </button>
              <button
                onClick={handleCreatePartition}
                disabled={!newPartitionName.trim() || creating}
                className="px-4 py-2 bg-[#4ec1f5] text-white rounded-lg hover:bg-[#3ba8d4] transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {creating && (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                )}
                {creating ? 'Creating...' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
