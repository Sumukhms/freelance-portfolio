import React from 'react';

export const Badge = ({ children, theme, color = 'default', size = 'sm', style, ...props }) => {
  const padding = size === 'md' ? '6px 12px' : '4px 8px';
  const fontSize = size === 'md' ? theme.typography.scale.sm.size : theme.typography.scale.xs.size;
  
  const bgColor = color === 'default' ? `${theme.colors.bg.tertiary}AA` : `${theme.colors.accent[color] || theme.colors.accent.primary}15`;
  const textColor = color === 'default' ? theme.colors.text.secondary : (theme.colors.accent[color] || theme.colors.accent.primary);
  const borderStyle = color === 'default' ? theme.borders.light : `inset 0 0 0 1px ${textColor}30`;

  const baseStyle = {
    padding,
    borderRadius: theme.radius.full,
    fontSize,
    fontFamily: theme.typography.fonts.code,
    fontWeight: 500,
    backgroundColor: bgColor,
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    color: textColor,
    display: 'inline-block',
    boxShadow: borderStyle,
    ...style,
  };

  return (
    <span style={baseStyle} {...props}>
      {children}
    </span>
  );
};
