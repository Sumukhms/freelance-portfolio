import React from 'react';

export const Badge = ({ children, theme, color = 'default', size = 'sm', style, ...props }) => {
  const padding = size === 'md' ? '6px 12px' : '4px 8px';
  const fontSize = size === 'md' ? theme.typography.scale.sm.size : theme.typography.scale.xs.size;
  
  const bgColor = color === 'default' ? theme.colors.bg.tertiary : `${theme.colors.accent[color] || theme.colors.accent.primary}20`;
  const textColor = color === 'default' ? theme.colors.text.secondary : (theme.colors.accent[color] || theme.colors.accent.primary);

  const baseStyle = {
    padding,
    borderRadius: theme.radius.full,
    fontSize,
    fontFamily: theme.typography.fonts.code,
    fontWeight: 500,
    backgroundColor: bgColor,
    color: textColor,
    display: 'inline-block',
    border: color === 'default' ? theme.borders.light : `1px solid ${textColor}40`,
    ...style,
  };

  return (
    <span style={baseStyle} {...props}>
      {children}
    </span>
  );
};
