export const FilterSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="mb-6">
    <h4 className="font-medium text-gray-900 mb-3">{title}</h4>
    {children}
  </div>
);