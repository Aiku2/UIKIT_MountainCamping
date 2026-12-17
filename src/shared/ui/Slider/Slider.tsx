import React from 'react';
import cn from 'classnames';
import { getVisibleRange } from '../../utils/math';
import styles from './Slider.module.css';

export interface SliderProps<T> {
  items: T[];
  itemWidth: number;
  viewportWidth: number;
  height?: number;
  scrollLeft: number;
  onScrollChange: (scrollLeft: number) => void;
  renderItem: (item: T, index: number) => React.ReactNode;
  className?: string;
}

export function Slider<T>({
  items,
  itemWidth,
  viewportWidth,
  height = 260,
  scrollLeft,
  onScrollChange,
  renderItem,
  className,
}: SliderProps<T>) {
  const totalWidth = items.length * itemWidth;
  const { startIndex, endIndex } = getVisibleRange(
    scrollLeft,
    viewportWidth,
    itemWidth,
    items.length
  );

  const visibleItems = [];
  for (let i = startIndex; i <= endIndex; i++) {
    visibleItems.push(
      <div
        key={i}
        className={styles.slide}
        style={{
          width: itemWidth,
          transform: `translateX(${i * itemWidth}px)`,
        }}
      >
        {renderItem(items[i], i)}
      </div>
    );
  }

  return (
    <div
      className={cn(styles.viewport, className)}
      style={{ height }}
      onScroll={(e) => onScrollChange(e.currentTarget.scrollLeft)}
    >
      <div className={styles.track} style={{ width: totalWidth }}>
        {visibleItems}
      </div>
    </div>
  );
}
