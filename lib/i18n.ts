import { Activity, Award, Certification, PortfolioFilter, PurposeOption, TagInfo } from '@/types';
import tagData from '@/content/tags.json';

export type Lang = 'ko' | 'en' | 'ja';

// 화면에 보이는 문구 모음. 한국어는 `/`, 영어는 `/en`, 일본어는 `/ja` 에서 쓰인다.
export const TEXT = {
  ko: {
    home: '/',
    nav: { home: 'Home', portfolio: 'Portfolio', store: 'Store', about: 'About', blog: 'Blog', faq: 'FAQ', contact: 'Contact' },
    hero: {
      soft: '♡말랑포근♡',
      tagline: '볼수록 귀여운 캐릭터를 그립니다.',
      works: [
        'SD/치비 캐릭터 디자인',
        '네컷만화',
        '이모티콘',
        '방송/광고용 일러스트',
        '영상',
      ],
      cta: '의뢰하기',
      videoLabel: '인사하는 볼따구 캐릭터',
    },
    portfolio: {
      lead: '다양한 스타일의 작업물을 확인하세요',
      empty: '해당 카테고리에 작품이 없습니다.',
      prev: '이전 이미지',
      next: '다음 이미지',
      back: '← 포트폴리오로 돌아가기',
      more: '포트폴리오 더보기',
      period: '작업 기간',
      purpose: '목적',
      downloads: '다운로드',
      rating: '평점',
      reviewCount: (n: number) => `리뷰 ${n}개`,
      reviews: '이용자 리뷰',
    },
    faq: { title: '자주 묻는 질문' },
    about: {
      title: '활동 기록',
      lead: '크리에이터로 참여한 서포터즈·기자단 활동과 주요 활동이에요',
      ongoing: '활동 중',
      now: '현재',
      certificates: '수료증',
      highlights: '주요 활동',
      more: '활동 기록 전체 보기',
      licenses: '자격증',
      licensesMore: '자격증 전체 보기',
      awards: '수상',
    },
    store: {
      lead: '바로 구매할 수 있는 이모티콘을 모았어요',
      seeAll: '작가 페이지에서 전체 보기',
      count: (n: number) => `${n}개`,
    },
    blog: {
      lead: '작업 이야기와 소식',
      empty: '아직 작성된 글이 없습니다.',
      back: '← 블로그 목록',
      more: '블로그 글 더 보기',
      comicGuide: '네컷만화 신청 안내 보기',
      works: '작업물 보기',
    },
    contact: {
      title: '의뢰 문의',
      lead: '프로젝트 의뢰나 문의사항이 있으시면 언제든지 연락주세요',
      name: '이름',
      namePlaceholder: '홍길동',
      email: '이메일',
      purpose: '사용목적',
      choose: '선택해주세요',
      message: '메시지',
      messagePlaceholder:
        '원하시는 내용을 적어주세요. 작업 완료 희망 날짜가 있다면 함께 적어주세요.',
      imageNote: '참고 이미지가 있다면 문의 후 받으시는 회신 메일에 첨부해서 보내주세요.',
      sending: '전송 중...',
      submit: '문의하기',
      success: '문의가 성공적으로 전송되었습니다! 빠른 시일 내에 답변드리겠습니다.',
      error: '문의 전송에 실패했습니다. 다시 시도해주세요.',
    },
    errors: {
      nameMin: '이름은 최소 2자 이상이어야 합니다.',
      nameMax: '이름은 50자를 초과할 수 없습니다.',
      email: '올바른 이메일 주소를 입력해주세요.',
      purpose: '사용목적을 선택해주세요.',
      messageMin: '메시지는 최소 10자 이상이어야 합니다.',
      messageMax: '메시지는 1000자를 초과할 수 없습니다.',
    },
  },
  en: {
    home: '/en',
    nav: { home: 'Home', portfolio: 'Portfolio', store: 'Store', about: 'About', blog: 'Blog', faq: 'FAQ', contact: 'Contact' },
    hero: {
      soft: '♡Soft & Cozy♡',
      tagline: 'Characters that get cuter the longer you look.',
      works: [
        'SD / chibi character design',
        'Four-panel comics',
        'Emoticons',
        'Illustrations for streams & ads',
        'Video',
      ],
      cta: 'Request a commission',
      videoLabel: 'Balltagu character waving hello',
    },
    portfolio: {
      lead: 'Browse work across different styles',
      empty: 'No work in this category yet.',
      prev: 'Previous image',
      next: 'Next image',
      back: '← Back to portfolio',
      more: 'See all work',
      period: 'Work period',
      purpose: 'Purpose',
      downloads: 'Downloads',
      rating: 'Rating',
      reviewCount: (n: number) => `${n} reviews`,
      reviews: 'User reviews',
    },
    faq: { title: 'Frequently asked questions' },
    about: {
      title: 'Activities',
      lead: 'Supporter and reporter programs I have joined as a creator, and other key activities',
      ongoing: 'Ongoing',
      now: 'Present',
      certificates: 'Certificates',
      highlights: 'Highlights',
      more: 'See all activities',
      licenses: 'Certifications',
      licensesMore: 'See all certifications',
      awards: 'Awards',
    },
    store: {
      lead: 'Emoticons you can buy right now',
      seeAll: 'See everything on the artist page',
      count: (n: number) => `${n} items`,
    },
    blog: {
      lead: 'Work notes and news',
      empty: 'No posts yet.',
      back: '← Back to blog',
      more: 'More posts',
      comicGuide: 'How to order a four-panel comic',
      works: 'Past work',
    },
    contact: {
      title: 'Commission inquiry',
      lead: 'Have a project or a question? Send a message any time.',
      name: 'Name',
      namePlaceholder: 'Your name',
      email: 'Email',
      purpose: 'Intended use',
      choose: 'Please choose',
      message: 'Message',
      messagePlaceholder:
        'Tell me what you would like. If you have a deadline in mind, please include it.',
      imageNote: 'If you have reference images, attach them to your reply to my response email.',
      sending: 'Sending...',
      submit: 'Send inquiry',
      success: 'Your inquiry was sent. I will get back to you soon.',
      error: 'The inquiry could not be sent. Please try again.',
    },
    errors: {
      nameMin: 'Name must be at least 2 characters.',
      nameMax: 'Name must be 50 characters or fewer.',
      email: 'Please enter a valid email address.',
      purpose: 'Please choose an intended use.',
      messageMin: 'Message must be at least 10 characters.',
      messageMax: 'Message must be 1000 characters or fewer.',
    },
  },
  ja: {
    home: '/ja',
    nav: { home: 'Home', portfolio: 'Portfolio', store: 'Store', about: 'About', blog: 'Blog', faq: 'FAQ', contact: 'Contact' },
    hero: {
      soft: '♡ふわもち♡',
      tagline: '見るほどかわいいキャラクターを描きます。',
      works: [
        'SD/ちびキャラデザイン',
        '4コマ漫画',
        'スタンプ',
        '配信・広告用イラスト',
        '動画',
      ],
      cta: 'ご依頼はこちら',
      videoLabel: 'あいさつするボルタグのキャラクター',
    },
    portfolio: {
      lead: 'さまざまなスタイルの作品をご覧ください',
      empty: 'このカテゴリーにはまだ作品がありません。',
      prev: '前の画像',
      next: '次の画像',
      back: '← ポートフォリオに戻る',
      more: '作品をもっと見る',
      period: '制作期間',
      purpose: '用途',
      downloads: 'ダウンロード',
      rating: '評価',
      reviewCount: (n: number) => `レビュー${n}件`,
      reviews: 'ユーザーレビュー',
    },
    faq: { title: 'よくある質問' },
    about: {
      title: '活動記録',
      lead: 'クリエイターとして参加したサポーターズ・記者団の活動と、主な活動です',
      ongoing: '活動中',
      now: '現在',
      certificates: '修了証',
      highlights: '主な活動',
      more: '活動記録をすべて見る',
      licenses: '資格',
      licensesMore: '資格をすべて見る',
      awards: '受賞',
    },
    store: {
      lead: 'すぐに購入できるスタンプをまとめました',
      seeAll: '作家ページですべて見る',
      count: (n: number) => `${n}件`,
    },
    blog: {
      lead: '制作の話とお知らせ',
      empty: 'まだ記事がありません。',
      back: '← ブログ一覧',
      more: 'ブログをもっと見る',
      comicGuide: '4コマ漫画のご依頼案内を見る',
      works: '制作した作品',
    },
    contact: {
      title: 'ご依頼・お問い合わせ',
      lead: 'ご依頼やご質問がありましたら、お気軽にご連絡ください',
      name: 'お名前',
      namePlaceholder: '山田 太郎',
      email: 'メールアドレス',
      purpose: '使用目的',
      choose: '選択してください',
      message: 'メッセージ',
      messagePlaceholder:
        'ご希望の内容をご記入ください。希望納期があればあわせてお書きください。',
      imageNote: '参考画像がある場合は、お問い合わせ後に届く返信メールに添付してお送りください。',
      sending: '送信中...',
      submit: '送信する',
      success: 'お問い合わせを送信しました。早めにお返事いたします。',
      error: '送信に失敗しました。もう一度お試しください。',
    },
    errors: {
      nameMin: 'お名前は2文字以上で入力してください。',
      nameMax: 'お名前は50文字以内で入力してください。',
      email: '正しいメールアドレスを入力してください。',
      purpose: '使用目的を選択してください。',
      messageMin: 'メッセージは10文字以上で入力してください。',
      messageMax: 'メッセージは1000文字以内で入力してください。',
    },
  },
} as const;

// 필터 버튼·해시태그의 외국어 표기 (content/tags.json 에서 읽는다. 번역이 없으면 한국어 그대로)
const TAG_INFO = new Map((tagData as TagInfo[]).map((tag) => [tag.name, tag]));
const ALL_LABEL = { en: 'All', ja: 'すべて' };

// 사용목적의 외국어 표기 (메일에는 한국어 값이 그대로 전송된다)
const PURPOSE_LABELS: Record<Exclude<Lang, 'ko'>, Record<PurposeOption, string>> = {
  en: {
    치지직: 'CHZZK',
    SOOP: 'SOOP',
    '그 외 방송용': 'Other streaming',
    유튜브: 'YouTube',
    '기업 광고': 'Corporate advertising',
    'SNS/개인용': 'Social media / personal',
    기타: 'Other',
  },
  ja: {
    치지직: 'CHZZK',
    SOOP: 'SOOP',
    '그 외 방송용': 'その他の配信',
    유튜브: 'YouTube',
    '기업 광고': '企業広告',
    'SNS/개인용': 'SNS・個人用',
    기타: 'その他',
  },
};

export const filterLabel = (filter: PortfolioFilter, lang: Lang) => {
  if (lang === 'ko') return filter;
  if (filter === '전체') return ALL_LABEL[lang];
  return TAG_INFO.get(filter)?.[lang] || filter;
};

export const purposeLabel = (purpose: PurposeOption, lang: Lang) =>
  lang === 'ko' ? purpose : PURPOSE_LABELS[lang][purpose];

// 언어별 주소 앞부분: 한국어는 없음, 영어 `/en`, 일본어 `/ja`
export const langPrefix = (lang: Lang) => (lang === 'ko' ? '' : `/${lang}`);

// 포폴 작업물의 언어별 제목 (번역이 없으면 한국어 제목)
export const projectTitle = (
  project: { title: string; titleEn?: string; titleJa?: string },
  lang: Lang
) => (lang === 'en' ? project.titleEn : lang === 'ja' ? project.titleJa : undefined) ?? project.title;

// 포폴 바로가기 버튼 문구의 번역 (목록에 없는 문구는 그대로 보인다)
const LINK_LABELS: Record<string, Record<Exclude<Lang, 'ko'>, string>> = {
  'OGQ 마켓에서 구매하기': { en: 'Buy on OGQ Market', ja: 'OGQマーケットで購入' },
  구매하기: { en: 'Buy', ja: '購入する' },
  '라인 스티커 구매하기': { en: 'Buy LINE stickers', ja: 'LINEスタンプを購入' },
  '댓글 전부 그렸습니다...': { en: 'I drew every comment...', ja: 'コメント全部描きました…' },
  '개인전 보러가기': { en: 'Visit the exhibition', ja: '個展を見る' },
  '구글 플레이에서 보기': { en: 'View on Google Play', ja: 'Google Playで見る' },
  '160만 뷰 영상 보기': { en: 'Watch the 1.6M-view video', ja: '160万回再生の動画を見る' },
};

export const linkLabel = (label: string, lang: Lang) =>
  lang === 'ko' ? label : LINK_LABELS[label]?.[lang] ?? label;

// 헤더의 언어 전환 버튼
export const LANGUAGES: { lang: Lang; label: string }[] = [
  { lang: 'ko', label: 'KR' },
  { lang: 'en', label: 'EN' },
  { lang: 'ja', label: 'JP' },
];

// 작업 기간 표기: 2026.10.12 - 2026.11.26 (하루짜리나 끝 날짜가 없으면 한 날짜만)
export const formatPeriod = (period?: { start: string; end?: string }) => {
  if (!period?.start) return '';
  const dot = (d: string) => d.replace(/-/g, '.');
  return period.end && period.end !== period.start ? `${dot(period.start)} - ${dot(period.end)}` : dot(period.start);
};

// 목적의 언어별 표기: 번역이 있으면 번역, 사용목적 선택지와 같으면 그 번역, 없으면 한국어 그대로
export const projectPurpose = (
  project: { purpose?: string; purposeEn?: string; purposeJa?: string },
  lang: Lang
) => {
  if (!project.purpose) return '';
  if (lang === 'ko') return project.purpose;
  const translated = lang === 'en' ? project.purposeEn : project.purposeJa;
  if (translated) return translated;
  const known = PURPOSE_LABELS[lang][project.purpose as PurposeOption];
  return known ?? project.purpose;
};

// 다운로드 수 표기: 10000 -> 1만+ / 10K+ / 1万+
export const formatDownloads = (n: number, lang: Lang) => {
  if (lang === 'en') return n >= 1000 ? `${n / 1000}K+` : `${n}+`;
  if (n >= 10000) return `${n / 10000}${lang === 'ja' ? '万' : '만'}+`;
  if (n >= 1000) return `${n / 1000}${lang === 'ja' ? '千' : '천'}+`;
  return `${n}+`;
};

// 가격 표기: 1900 -> 1,900원 / ₩1,900 / 1,900ウォン, 0 -> 무료 / Free / 無料
export const formatPrice = (won: number, lang: Lang) => {
  if (won === 0) return lang === 'en' ? 'Free' : lang === 'ja' ? '無料' : '무료';
  const n = won.toLocaleString('en-US');
  return lang === 'en' ? `₩${n}` : lang === 'ja' ? `${n}ウォン` : `${n}원`;
};

// 활동 기록의 언어별 이름·설명·배지
export const activityText = (a: Activity, lang: Lang) => ({
  name: (lang === 'en' ? a.nameEn : lang === 'ja' ? a.nameJa : undefined) ?? a.name,
  description: (lang === 'en' ? a.descriptionEn : lang === 'ja' ? a.descriptionJa : undefined) ?? a.description,
  badges: (lang === 'en' ? a.badgesEn : lang === 'ja' ? a.badgesJa : undefined) ?? a.badges ?? [],
});

// 활동 기간: 2023.10 - 현재 / 2025.02 - 2025.12 / 2026.03
export const activityPeriod = (a: Activity, lang: Lang) => {
  const dot = (d: string) => d.replace(/-/g, '.');
  const start = dot(a.period.start);
  if (a.ongoing) return `${start} - ${TEXT[lang].about.now}`;
  return a.period.end && a.period.end !== a.period.start ? `${start} - ${dot(a.period.end)}` : start;
};

// 자격증의 언어별 표기
export const certificationText = (c: Certification, lang: Lang) => {
  const pick = (ko?: string, en?: string, ja?: string) =>
    (lang === 'en' ? en : lang === 'ja' ? ja : undefined) ?? ko ?? '';
  return {
    name: pick(c.name, c.nameEn, c.nameJa),
    detail: pick(c.detail, c.detailEn, c.detailJa),
    note: pick(c.note, c.noteEn, c.noteJa),
    date: c.date.replace(/-/g, '.'),
  };
};

// 수상 경력의 언어별 표기
export const awardText = (a: Award, lang: Lang) => {
  const pick = (ko?: string, en?: string, ja?: string) =>
    (lang === 'en' ? en : lang === 'ja' ? ja : undefined) ?? ko ?? '';
  const dot = (d: string) => d.replace(/-/g, '.');
  return {
    name: pick(a.name, a.nameEn, a.nameJa),
    prize: pick(a.prize, a.prizeEn, a.prizeJa),
    work: pick(a.work, a.workEn, a.workJa),
    date: a.end && a.end !== a.date ? `${dot(a.date)} - ${dot(a.end)}` : dot(a.date),
  };
};
