export function getVisibleRange(
  scrollLeft: number,
  viewportWidth: number,
  itemWidth: number,
  totalCount: number,
  overscan = 1
) {
  const startIndex = Math.max(0, Math.floor(scrollLeft / itemWidth) - overscan);
  const visibleCount = Math.ceil(viewportWidth / itemWidth);
  const endIndex = Math.min(totalCount - 1, startIndex + visibleCount + overscan * 2);
  return { startIndex, endIndex };
}
