import React from 'react';
import cn from 'classnames';
import styles from './Iframe.module.css';

export interface IframeProps extends React.IframeHTMLAttributes<HTMLIFrameElement> {
  height?: number | string;
}

export const Iframe: React.FC<IframeProps> = ({
  height = 320,
  className,
  title = 'Embedded content',
  ...props
}) => {
  return (
    <div className={cn(styles.container, className)} style={{ height }}>
      <iframe
        title={title}
        loading="lazy"
        className={styles.frame}
        {...props}
      />
    </div>
  );
};
