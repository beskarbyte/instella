import { Suspense } from "react"
import { DocumentApprovalDetail } from "@/components/approval/document-approval-detail"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

interface PageProps {
  params: {
    documentId: string
  }
}

function ApprovalDetailSkeleton() {
  return (
    <div className="h-screen flex">
      <div className="w-1/2 border-r border-[rgb(var(--border))] p-4">
        <div className="h-full bg-gray-50 rounded-lg animate-pulse" />
      </div>
      <div className="w-1/2 p-4">
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-32 surface-bg rounded-lg animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function DocumentApprovalDetailPage({ params }: PageProps) {
  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="border-b border-[rgb(var(--border))] p-4 bg-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/documents/approval">
              <Button variant="ghost" size="sm" className="flex items-center">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Queue
              </Button>
            </Link>
            <div>
              <h1 className="text-xl font-semibold text-[rgb(var(--primary))]">Document Review</h1>
              <p className="text-sm text-[rgb(var(--text-secondary))]">Review and approve extracted data fields</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <Suspense fallback={<ApprovalDetailSkeleton />}>
          <DocumentApprovalDetail documentId={params.documentId} />
        </Suspense>
      </div>
    </div>
  )
}
