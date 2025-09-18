"use client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FundOverviewTab } from "./fund-overview-tab"
import { FundScoringTab } from "./fund-scoring-tab"
import { FundDocumentsTab } from "./fund-documents-tab"
import { FundBenchmarksTab } from "./fund-benchmarks-tab"
import { FundICMemoTab } from "./fund-ic-memo-tab"

interface FundEvaluationTabsProps {
  fundId: string
}

export function FundEvaluationTabs({ fundId }: FundEvaluationTabsProps) {
  return (
    <Tabs defaultValue="overview" className="w-full">
      <TabsList className="grid w-full grid-cols-5 mb-6">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="scoring">Scoring</TabsTrigger>
        <TabsTrigger value="documents">Documents</TabsTrigger>
        <TabsTrigger value="benchmarks">Benchmarks</TabsTrigger>
        <TabsTrigger value="ic-memo">IC Memo</TabsTrigger>
      </TabsList>

      <TabsContent value="overview">
        <FundOverviewTab fundId={fundId} />
      </TabsContent>

      <TabsContent value="scoring">
        <FundScoringTab fundId={fundId} />
      </TabsContent>

      <TabsContent value="documents">
        <FundDocumentsTab fundId={fundId} />
      </TabsContent>

      <TabsContent value="benchmarks">
        <FundBenchmarksTab fundId={fundId} />
      </TabsContent>

      <TabsContent value="ic-memo">
        <FundICMemoTab fundId={fundId} />
      </TabsContent>
    </Tabs>
  )
}
