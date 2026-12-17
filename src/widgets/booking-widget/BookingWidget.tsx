import React, { useState } from 'react';
import { Button, Input, Text, Slider, Iframe } from '../../shared/ui';
import { MOUNTAIN_VIEWS } from '../../shared/api/campApi';
import { SpotCard } from '../../entities/spot/ui/SpotCard';

export const BookingWidget: React.FC = () => {
  const [scrollLeft, setScrollLeft] = useState(0);
  const [guestName, setGuestName] = useState('');
  const [needTent, setNeedTent] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <section>
        <Text as="h2" variant="h2" style={{ marginBottom: 12 }}>Виды из нашего лагеря</Text>
        <Slider
          items={MOUNTAIN_VIEWS}
          itemWidth={300}
          viewportWidth={900}
          height={250}
          scrollLeft={scrollLeft}
          onScrollChange={setScrollLeft}
          renderItem={(spot) => <SpotCard spot={spot} />}
        />
      </section>

      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', padding: 20, borderRadius: 10, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Text as="h2" variant="h2">Бронь места у костра</Text>
          <Input
            label="Ваше имя"
            placeholder="Например, Алексей"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
          />
          <Input
            type="checkbox"
            label="Арендовать утепленную палатку и спальник"
            checked={needTent}
            onChange={(e) => setNeedTent(e.target.checked)}
          />
          <Button onClick={() => setSubmitted(true)} disabled={!guestName.trim()}>
            Забронировать место
          </Button>
          {submitted && (
            <Text tone="accent">
              Заявка принята для {guestName}! {needTent ? 'Палатка включена.' : 'Со своей палаткой.'}
            </Text>
          )}
        </div>

        <div>
          <Text as="h2" variant="h2" style={{ marginBottom: 12 }}>Карта базового лагеря</Text>
          <Iframe
            height={250}
            src="https://www.openstreetmap.org/export/embed.html?bbox=86.50%2C50.00%2C86.70%2C50.15&layer=mapnik&marker=50.075%2C86.60"
            title="Карта горного лагеря"
          />
        </div>
      </section>
    </div>
  );
};
