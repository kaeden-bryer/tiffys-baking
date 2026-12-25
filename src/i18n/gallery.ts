import type { ImageMetadata } from 'astro';
import fig from '../assets/cakes/IMG_1689.jpg';
import pinkFruit from '../assets/cakes/IMG_1941.jpg';
import godBless from '../assets/cakes/IMG_1949.jpg';
import bible from '../assets/cakes/IMG_2033.jpg';
import strawberryBox from '../assets/cakes/IMG_2870.jpg';
import strawberryRing from '../assets/cakes/IMG_7573.jpg';
import grape from '../assets/cakes/IMG_8358.jpg';
import dragonFruit from '../assets/cakes/IMG_8514.jpg';
import snowman from '../assets/cakes/IMG_9314.jpg';
import luffy from '../assets/cakes/IMG_2757.jpg';
import redVelvet from '../assets/cakes/red-velvet.jpg';
import mangoMousse from '../assets/cakes/mango-mousse.jpg';
import blueberryBasque from '../assets/cakes/blueberry-basque.jpg';
import taroBerry from '../assets/cakes/taro-berry.jpg';
import pastorFruit from '../assets/cakes/pastor-fruit.jpg';

export const heroImage = strawberryRing;
export const aboutImage = fig;

export const gallery: { src: ImageMetadata; en: string; zh: string }[] = [
  { src: strawberryRing, en: 'Strawberry & blueberry cream cake', zh: '草莓藍莓鮮奶油蛋糕' },
  { src: snowman, en: "Snowman baby's one-month cake", zh: '雪人寶寶滿月蛋糕' },
  { src: fig, en: 'Fig & berry birthday cake', zh: '無花果莓果生日蛋糕' },
  { src: grape, en: 'Green grape birthday cake', zh: '青葡萄生日蛋糕' },
  { src: luffy, en: 'Luffy birthday cake', zh: '黑贼王路飞生日蛋糕' },
  { src: godBless, en: '“God Bless” blueberry cake', zh: '藍莓祝福蛋糕' },
  { src: dragonFruit, en: 'Strawberry & dragon fruit cake', zh: '草莓火龍果蛋糕' },
  // { src: pinkFruit, en: 'Mixed fruit cake with pink cream', zh: '粉紅鮮果蛋糕' },
  { src: bible, en: 'Bible cake', zh: '聖經造型蛋糕' },
  { src: strawberryBox, en: 'Strawberry cream cake', zh: '草莓鮮奶油蛋糕' },
  { src: redVelvet, en: 'Red velvet fresh fruit cake', zh: '紅絲絨鮮果蛋糕' },
  { src: taroBerry, en: 'Double taro berry cake', zh: '雙層芋泥莓果蛋糕' },
  { src: blueberryBasque, en: 'Blueberry Basque cheesecake', zh: '藍莓巴斯克蛋糕' },
  { src: mangoMousse, en: 'Mango mousse cake', zh: '芒果慕斯蛋糕' },
  { src: pastorFruit, en: 'Taro mango congrats cake', zh: '芋泥芒果鮮果蛋糕' },
];
