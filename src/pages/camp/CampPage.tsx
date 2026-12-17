import React from 'react';
import { Text } from '../../shared/ui';
import { BookingWidget } from '../../widgets/booking-widget/BookingWidget';

export const CampPage: React.FC = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
    <header>
      <Text as="h1" variant="h1">Горный кемпинг «Алтайский пик»</Text>
      <Text tone="muted">Панорамные виды на ледники, чистый воздух и вечерний костер на высоте 2000 метров.</Text>
    </header>
    <BookingWidget />
  </div>
);
