import { Grid, List } from "lucide-react";

export const ViewModeToggle = ({ 
  viewMode, 
  setViewMode 
}: { 
  viewMode: 'grid' | 'list';
  setViewMode: (mode: 'grid' | 'list') => void;
}) => (
  <div className="flex border border-gray-300 rounded-md">
    <button 
      onClick={() => setViewMode('grid')} 
      className={`p-2 ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:text-blue-600'}`}
    >
      <Grid className="w-5 h-5"/>
    </button>
    <button 
      onClick={() => setViewMode('list')} 
      className={`p-2 ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:text-blue-600'}`}
    >
      <List className="w-5 h-5"/>
    </button>
  </div>
);