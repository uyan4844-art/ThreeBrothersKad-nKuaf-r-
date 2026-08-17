import React from 'react';
import styles from './Button.module.css';

/**
 * Reusable Button Component for ThreeBrothers
 * 
 * @param {Object} props
 * @param {'primary' | 'secondary' | 'outline' | 'whatsapp' | 'text'} [props.variant='primary']
 * @param {'sm' | 'md' | 'lg'} [props.size='md']
 * @param {'button' | 'submit' | 'reset'} [props.type='button']
 * @param {string} [props.href]
 * @param {boolean} [props.isExternal]
 * @param {React.ReactNode} [props.icon]
 * @param {'left' | 'right'} [props.iconPosition='right']
 * @param {boolean} [props.fullWidth]
 * @param {React.ReactNode} props.children
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  href,
  isExternal = false,
  icon,
  iconPosition = 'right',
  fullWidth = false,
  children,
  className = '',
  ...rest
}) {
  const combinedClassName = [
    styles.button,
    styles[variant],
    styles[size],
    fullWidth ? styles.fullWidth : '',
    className
  ].filter(Boolean).join(' ');

  const content = (
    <>
      {icon && iconPosition === 'left' && <span className={styles.icon}>{icon}</span>}
      <span className={styles.label}>{children}</span>
      {icon && iconPosition === 'right' && <span className={styles.icon}>{icon}</span>}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={combinedClassName}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={combinedClassName} {...rest}>
      {content}
    </button>
  );
}
