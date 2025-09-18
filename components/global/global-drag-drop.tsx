"use client"

import { useState, useEffect, useCallback } from "react"
import { Upload, FileText, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface GlobalDragDropProps {
  acceptedTypes?: string[]
  maxFileSize?: number // in MB
}

export function GlobalDragDrop({
  acceptedTypes = [".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx"],
  maxFileSize = 50,
}: GlobalDragDropProps) {
  // Handle global file drops - could route to appropriate upload handler
  const handleFilesDropped = useCallback((files: FileList) => {
    console.log("Files dropped globally:", files)
    // You can add routing logic here based on current page or user preference
    // For example, you could use Next.js router to determine current page
    // and route to appropriate upload handler
  }, [])
  const [isDragActive, setIsDragActive] = useState(false)
  const [dragCounter, setDragCounter] = useState(0)

  const handleDragEnter = useCallback((e: DragEvent) => {
    e.preventDefault()
    e.stopPropagation()

    setDragCounter((prev) => prev + 1)

    if (e.dataTransfer?.items && e.dataTransfer.items.length > 0) {
      setIsDragActive(true)
    }
  }, [])

  const handleDragLeave = useCallback(
    (e: DragEvent) => {
      e.preventDefault()
      e.stopPropagation()

      setDragCounter((prev) => prev - 1)

      if (dragCounter <= 1) {
        setIsDragActive(false)
      }
    },
    [dragCounter],
  )

  const handleDragOver = useCallback((e: DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }, [])

  const handleDrop = useCallback(
    (e: DragEvent) => {
      e.preventDefault()
      e.stopPropagation()

      setIsDragActive(false)
      setDragCounter(0)

      if (e.dataTransfer?.files && e.dataTransfer.files.length > 0) {
        handleFilesDropped(e.dataTransfer.files)
      }
    },
    [handleFilesDropped],
  )

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isDragActive) {
        setIsDragActive(false)
        setDragCounter(0)
      }
    }

    if (isDragActive) {
      document.addEventListener("dragenter", handleDragEnter)
      document.addEventListener("dragleave", handleDragLeave)
      document.addEventListener("dragover", handleDragOver)
      document.addEventListener("drop", handleDrop)
      document.addEventListener("keydown", handleKeyDown)
    }

    return () => {
      document.removeEventListener("dragenter", handleDragEnter)
      document.removeEventListener("dragleave", handleDragLeave)
      document.removeEventListener("dragover", handleDragOver)
      document.removeEventListener("drop", handleDrop)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [isDragActive, handleDragEnter, handleDragLeave, handleDragOver, handleDrop])

  useEffect(() => {
    document.addEventListener("dragenter", handleDragEnter)

    return () => {
      document.removeEventListener("dragenter", handleDragEnter)
    }
  }, [handleDragEnter])

  if (!isDragActive) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm flex items-center justify-center p-8">
      {/* Background overlay */}
      <div
        className="absolute inset-0"
        onClick={() => {
          setIsDragActive(false)
          setDragCounter(0)
        }}
      />

      {/* Drop zone */}
      <Card className="relative w-full max-w-2xl mx-auto transform scale-105 shadow-2xl border-2 border-dashed border-[rgb(var(--primary))] bg-white/95">
        <CardContent className="p-12 text-center">
          <div className="absolute top-4 right-4">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full"
              onClick={() => {
                setIsDragActive(false)
                setDragCounter(0)
              }}
            >
              <X className="h-4 w-4 text-gray-600" />
            </Button>
          </div>

          <div className="animate-bounce mb-6">
            <Upload className="h-16 w-16 mx-auto text-[rgb(var(--primary))]" />
          </div>

          <h2 className="text-2xl font-bold brand-text font-serif mb-4">Drop Your Documents Here</h2>

          <p className="text-[rgb(var(--text-secondary))] mb-6 text-lg">
            Release to upload your files for AI-powered analysis
          </p>

          <div className="flex items-center justify-center space-x-4 text-sm text-[rgb(var(--text-secondary))]">
            <div className="flex items-center space-x-2">
              <FileText className="h-4 w-4 text-gray-600" />
              <span>Supports: {acceptedTypes.join(", ")}</span>
            </div>
            <div className="w-px h-4 bg-[rgb(var(--border))]" />
            <span>Max size: {maxFileSize}MB</span>
          </div>

          <div className="mt-6 text-xs text-[rgb(var(--text-secondary))]">
            Press <kbd className="px-2 py-1 bg-gray-100 rounded text-xs">Esc</kbd> to cancel
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
