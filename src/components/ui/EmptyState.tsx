// components/ui/EmptyState.tsx
import { Search } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  description?: string;
}

export default function EmptyState({ 
  title = "No products found.",
  description = "Try changing your search filters or keywords"
}: EmptyStateProps) {
  return (
    <div className="text-center py-16 slide-up bg-white/60 backdrop-blur-sm rounded-2xl border border-white/20">
      <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
        <Search className="w-10 h-10 text-gray-400" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        {title}
      </h3>
      <p className="text-gray-500">
        {description}
      </p>
    </div>
  );
}