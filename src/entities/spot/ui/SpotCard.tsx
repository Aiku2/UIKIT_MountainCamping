import React from 'react';
import { Text } from '../../../shared/ui';
import type { MountainView } from '../model/types';

export const SpotCard: React.FC<{ spot: MountainView }> = ({ spot }) => (
  <div style={{ background: 'var(--bg-card)', borderRadius: 10, overflow: 'hidden', height: '100%', border: '1px solid var(--border-color)' }}>
    <img src={spot.imageUrl} alt={spot.title} style={{ width: '100%', height: 170, objectFit: 'cover' }} />
    <div style={{ padding: 12 }}>
      <Text as="h3" variant="body"><b>{spot.title}</b></Text>
      <Text variant="caption">{spot.altitude}</Text>
    </div>
  </div>
);
