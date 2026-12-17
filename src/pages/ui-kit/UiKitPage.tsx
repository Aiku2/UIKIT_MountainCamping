import React, { useState } from 'react';
import { Button, Text, Input, Iframe, Slider } from '../../shared/ui';

export const UiKitPage: React.FC = () => {
  const [text, setText] = useState('');
  const [checked, setChecked] = useState(false);
  const [scroll, setScroll] = useState(0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <Text as="h1" variant="h1">UI-Kit: Mountain Camp</Text>

      <div>
        <Text as="h2" variant="h2">1. Buttons</Text>
        <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button disabled>Disabled</Button>
        </div>
      </div>

      <div>
        <Text as="h2" variant="h2">2. Typography (Text)</Text>
        <Text as="h1" variant="h1">Заголовок H1</Text>
        <Text as="h2" variant="h2">Заголовок H2</Text>
        <Text variant="body">Обычный текст описания маршрута</Text>
        <Text variant="caption">Подпись / высота над уровнем моря</Text>
      </div>

      <div style={{ maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Text as="h2" variant="h2">3. Input & Checkbox</Text>
        <Input label="Текстовое поле" value={text} onChange={(e) => setText(e.target.value)} placeholder="Введите текст..." />
        <Input type="checkbox" label="Чекбокс согласия" checked={checked} onChange={(e) => setChecked(e.target.checked)} />
      </div>

      <div>
        <Text as="h2" variant="h2">4. Iframe</Text>
        <Iframe height={200} src="https://openstreetmap.org" />
      </div>

      <div>
        <Text as="h2" variant="h2">5. Virtualized Stateless Slider</Text>
        <Slider
          items={Array.from({ length: 100 }, (_, i) => `Виртуальный элемент #${i + 1}`)}
          itemWidth={220}
          viewportWidth={800}
          height={100}
          scrollLeft={scroll}
          onScrollChange={setScroll}
          renderItem={(label) => (
            <div style={{ background: '#2d6a4f', color: '#fff', height: '100%', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {label}
            </div>
          )}
        />
      </div>
    </div>
  );
};
