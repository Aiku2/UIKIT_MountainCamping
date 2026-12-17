import React from 'react';
import cn from 'classnames';
import styles from './Input.module.css';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({
  type = 'text',
  label,
  className,
  id,
  ...props
}) => {
  const isCheckbox = type === 'checkbox';

  return (
    <label htmlFor={id} className={cn(styles.wrapper, isCheckbox && styles.checkboxWrapper)}>
      {!isCheckbox && label && <span className={styles.label}>{label}</span>}
      <input
        id={id}
        type={type}
        className={cn(isCheckbox ? styles.checkbox : styles.input, className)}
        {...props}
      />
      {isCheckbox && label && <span className={styles.label}>{label}</span>}
    </label>
  );
};
