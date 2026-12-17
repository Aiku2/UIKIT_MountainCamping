import type { MountainView } from '../../entities/spot/model/types';

const SPOTS = [
  'Пик Ак-Тру',
  'Перевал Кату-Ярык',
  'Озеро Горных Духов',
  'Долина Семи Озёр',
  'Плато Укок',
  'Ледник Маашей',
  'Мультинские озёра',
  'Ущелье Актру',
  'Перевал Чике-Таман',
  'Белуха (Базовый лагерь)',
];

export const MOUNTAIN_VIEWS: MountainView[] = Array.from({ length: 10 }, (_, idx) => ({
  id: idx + 1,
  title: SPOTS[idx],
  altitude: (1850 + idx * 95) + ' м над уровнем моря',
  imageUrl: '/images/' + (idx + 1) + 'gora.jpg',
}));
