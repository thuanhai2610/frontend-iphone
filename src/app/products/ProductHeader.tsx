// components/products/ProductsHeader.tsx
interface ProductsHeaderProps {
  categoryLabel: string;
}

export default function ProductsHeader({ categoryLabel }: ProductsHeaderProps) {
  return (
    <div className="text-center mb-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-4 slide-up">
        {categoryLabel}
      </h1>
      <p className="text-lg text-gray-600 slide-up" style={{ animationDelay: '0.1s' }}>
        Explore the iPhone collection with the most advanced technology
      </p>
    </div>
  );
}