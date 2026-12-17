import React from 'react';
import cn from 'classnames';
import styles from './Text.module.css';

export interface TextProps {
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  variant?: 'h1' | 'h2' | 'body' | 'caption';
  tone?: 'default' | 'muted' | 'accent';
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export const Text: React.FC<TextProps> = ({
  as: Component = 'p',
  variant = 'body',
  tone = 'default',
  className,
  style,
  children,
}) => {
  return (
    <Component
      style={style}
      className={cn(styles[variant], tone !== 'default' && styles[tone], className)}
    >
      {children}
    </Component>
  );
};
