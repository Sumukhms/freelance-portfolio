import React from 'react';

export const Button = ({ children, theme, variant = 'primary', size = 'md', onClick, style, ...props }) => {
  const padding = size === 'lg' ? '16px 24px' : '12px 16px';
  const borderRadius = size === 'lg' ? theme.radius.lg : theme.radius.md;
  
  const baseStyle = {
    padding,
    borderRadius,
    fontWeight: 600,
    fontFamily: theme.typography.fonts.body,
    fontSize: theme.typography.scale[size === 'lg' ? 'lg' : 'base'].size,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    border: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
    backgroundColor: variant === 'primary' ? theme.colors.accent.primary : 'transparent',
    color: variant === 'primary' ? '#000' : theme.colors.text.primary,
    border: variant === 'outline' ? `1px solid ${theme.colors.accent.primary}` : 'none',
    ...style,
  };

  return (
    <button 
      style={baseStyle} 
      onClick={onClick}
      onMouseEnter={(e) => {
        e.currentTarget.style.opacity = '0.9';
        if (variant === 'outline') {
          e.currentTarget.style.backgroundColor = `${theme.colors.accent.primary}20`;
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.opacity = '1';
        if (variant === 'outline') {
          e.currentTarget.style.backgroundColor = 'transparent';
        }
      }}
      {...props}
    >
      {children}
    </button>
  );
};
