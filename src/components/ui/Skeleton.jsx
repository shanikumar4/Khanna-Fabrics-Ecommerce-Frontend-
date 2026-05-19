/** Skeleton shimmer primitives */

export const SkeletonBox = ({ className = '' }) => (
  <div className={`shimmer-bg rounded ${className}`} role="status" aria-label="Loading…" />
);

export const ProductCardSkeleton = () => (
  <div className="flex flex-col gap-3">
    <SkeletonBox className="w-full aspect-portrait rounded-xl" />
    <SkeletonBox className="h-3 w-3/4 rounded" />
    <SkeletonBox className="h-3 w-1/2 rounded" />
    <SkeletonBox className="h-4 w-1/3 rounded" />
  </div>
);

export const HeroSkeleton = () => (
  <SkeletonBox className="w-full h-screen" />
);

export const TextSkeleton = ({ lines = 3 }) => (
  <div className="flex flex-col gap-2">
    {Array.from({ length: lines }).map((_, i) => (
      <SkeletonBox key={i} className={`h-3 rounded ${i === lines - 1 ? 'w-2/3' : 'w-full'}`} />
    ))}
  </div>
);

export default SkeletonBox;
