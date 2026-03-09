import type { PaginationMeta } from '@/types/payment-order';

interface Props {
  pagination: PaginationMeta;
  onPageChange: (page: number) => void;
}

export function Pagination({ pagination, onPageChange }: Props) {
  const { page, totalPages, total, limit } = pagination;
  const from = total === 0 ? 0 : (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white rounded-lg border border-gray-200 px-4 py-3 text-sm">
      <p className="text-gray-500">
        Showing{' '}
        <span className="font-medium text-gray-700">{from}</span>
        {' – '}
        <span className="font-medium text-gray-700">{to}</span>
        {' of '}
        <span className="font-medium text-gray-700">{total}</span>
        {' orders'}
      </p>

      <div className="flex items-center gap-2">
        <span className="text-gray-400 text-xs">
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="px-3 py-1.5 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-xs font-medium"
        >
          ← Previous
        </button>
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          className="px-3 py-1.5 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-xs font-medium"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
