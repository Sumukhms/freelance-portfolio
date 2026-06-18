import React from 'react';
import { Card } from './Card';
import { Badge } from './Badge';

export const ProjectCard = ({ theme, title, description, image, tags = [], href, style, ...props }) => {
  return (
    <Card 
      theme={theme} 
      variant="elevated" 
      style={{ padding: 0, overflow: 'hidden', cursor: href ? 'pointer' : 'default', ...style }} 
      onClick={() => href && (window.location.href = href)}
      {...props}
    >
      <div style={{
        width: '100%',
        height: '200px',
        backgroundColor: theme.colors.bg.tertiary,
        backgroundImage: image ? `url(${image})` : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderBottom: theme.borders.light,
      }} />
      <div style={{ padding: theme.spacing.xl }}>
        <h3 style={{ 
          margin: '0 0 8px 0', 
          fontSize: theme.typography.scale.xl.size,
          fontFamily: theme.typography.fonts.display,
          color: theme.colors.text.primary,
        }}>
          {title}
        </h3>
        <p style={{ 
          margin: `0 0 ${theme.spacing.lg} 0`, 
          fontSize: theme.typography.scale.sm.size,
          color: theme.colors.text.secondary,
          lineHeight: 1.6,
        }}>
          {description}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {tags.map((tag, i) => (
            <Badge key={i} theme={theme} color="default">{tag}</Badge>
          ))}
        </div>
      </div>
    </Card>
  );
};
