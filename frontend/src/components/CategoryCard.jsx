import { Link } from 'react-router-dom';

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/products?category=${category.id}`}
      className="bg-surface rounded-lg border border-outline p-4 hover:border-secondary transition-colors flex items-center gap-4 h-full"
    >
      <div className="w-12 h-12 rounded bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
        <span className="material-symbols-outlined text-[24px]">{category.icon}</span>
      </div>
      <div>
        <h3 className="font-semibold text-sm text-primary">{category.name}</h3>
        <p className="text-xs text-on-surface-variant">{category.description}</p>
      </div>
    </Link>
  );
}
