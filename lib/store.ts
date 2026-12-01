import { Project } from '@/types';
import { Lang } from '@/lib/i18n';
import { PROJECTS } from '@/lib/constants';

// 판매처. 작업물 링크 주소로 어느 스토어 상품인지 알아낸다.
export interface StoreInfo {
  key: string;
  name: Record<Lang, string>;
  note: Record<Lang, string>;
  hosts: string[]; // 이 주소가 들어간 링크면 이 스토어 상품
  home?: string; // 작가 전체 상품 페이지
}

export const STORES: StoreInfo[] = [
  {
    key: 'ogq',
    name: { ko: 'OGQ 마켓', en: 'OGQ Market', ja: 'OGQマーケット' },
    note: {
      ko: '네이버 블로그·카페 등에서 쓰는 이모티콘',
      en: 'Stickers for Naver Blog, Cafe and more',
      ja: 'NAVERブログ・カフェなどで使えるスタンプ',
    },
    hosts: ['ogq.me', 'ogqmarket'],
    home: 'https://api.market.ogq.me/da/iv/5b797b9a09f00',
  },
  {
    key: 'line',
    name: { ko: 'LINE 스티커', en: 'LINE Stickers', ja: 'LINEスタンプ' },
    note: {
      ko: 'LINE 메신저 크리에이터스 스티커',
      en: 'Creators’ stickers for the LINE messenger',
      ja: 'LINEのクリエイターズスタンプ',
    },
    hosts: ['line.me'],
    home: 'https://line.me/S/shop/sticker/author/5062500',
  },
  {
    key: 'play',
    name: { ko: '카카오톡 테마', en: 'KakaoTalk themes', ja: 'カカオトークテーマ' },
    note: {
      ko: '구글 플레이에서 받는 안드로이드용 테마',
      en: 'Android themes on Google Play',
      ja: 'Google Playで入手できるAndroid用テーマ',
    },
    hosts: ['play.google.com'],
  },
];

export const storeItems = (store: StoreInfo): Project[] =>
  PROJECTS.filter((project) =>
    (project.links ?? []).some((link) => store.hosts.some((host) => link.url.includes(host)))
  );
