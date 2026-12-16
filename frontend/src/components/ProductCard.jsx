import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/format';

export default function ProductCard({ product, onAddToCart }) {
  return (
    <article className="bg-surface rounded-lg border border-outline p-4 shadow-[0_2px_8px_rgba(19,25,33,0.06)] hover:shadow-[0_6px_16px_rgba(19,25,33,0.1)] transition-shadow flex flex-col h-full relative">
      {product.discountPercent > 0 && (
        <span className="absolute top-2 left-2 px-2 py-0.5 rounded-sm bg-discount text-on-discount text-xs font-semibold tabular-nums z-10">
          {product.discountPercent}% OFF
        </span>
      )}

      <Link to={`/products/${product.id}`} className="block mb-3">
        <div className="aspect-square rounded-md bg-surface-container overflow-hidden flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      </Link>

      <div className="flex flex-col flex-1 gap-1.5">
        <Link
          to={`/products/${product.id}`}
          className="font-semibold text-sm text-primary hover:text-secondary transition-colors line-clamp-2"
        >
          {product.name}
        </Link>

        <div className="flex items-center gap-1.5">
          <span className="text-sm font-semibold text-on-surface tabular-nums">{product.rating}</span>
          <div className="flex text-secondary">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className="material-symbols-outlined text-[14px]"
                style={{ fontVariationSettings: star <= Math.round(product.rating) ? "'FILL' 1" : "'FILL' 0" }}
              >
                star
              </span>
            ))}
          </div>
          <span className="text-xs text-on-surface-variant tabular-nums">({product.reviewCount.toLocaleString('en-IN')})</span>
        </div>

        <div className="flex items-baseline gap-2 mt-1">
          <span className="text-lg font-bold text-primary tabular-nums">{formatPrice(product.price)}</span>
          {product.originalPrice > product.price && (
            <span className="text-sm text-on-surface-variant line-through tabular-nums">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        <p className="text-xs text-success mt-0.5">
          {product.stock > 0 ? 'In stock' : 'Out of stock'}
        </p>

        <button
          type="button"
          onClick={() => onAddToCart?.(product)}
          disabled={product.stock === 0}
          className="mt-auto w-full py-2 rounded bg-secondary text-on-secondary text-sm font-semibold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}
