export function BenchmarkHeader() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 p-8">
      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-3 font-serif text-gray-900">Industry Benchmarks</h1>
            <p className="text-gray-600 text-lg max-w-2xl leading-relaxed">
              Advanced portfolio performance analysis with comprehensive valuation multiples, operational metrics, and
              value creation tracking against industry standards
            </p>
          </div>
          <div className="hidden lg:flex items-center space-x-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">47</div>
              <div className="text-gray-500 text-sm">Portfolio Companies</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">12</div>
              <div className="text-gray-500 text-sm">Industry Sectors</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">2.3x</div>
              <div className="text-gray-500 text-sm">Avg Multiple</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
