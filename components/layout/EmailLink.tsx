'use client';

import { useEffect, useRef, useState } from 'react';

// 메일 버튼: 메일 앱이 없는 PC에서는 mailto가 아무 반응이 없어서,
// 마우스로 쓰는 화면에서는 주소를 복사하고 안내를 띄운다. 휴대폰은 그대로 메일 앱을 연다.
const MESSAGE = {
  ko: '메일 주소를 복사했어요',
  en: 'Email address copied',
  ja: 'メールアドレスをコピーしました',
} as const;

export default function EmailLink({
  url,
  className,
  label,
  children,
}: {
  url: string;
  className?: string;
  label: string;
  children: React.ReactNode;
}) {
  const address = url.replace(/^mailto:/, '');
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const onClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    const desktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!desktop) return; // 휴대폰: 메일 앱 열기

    e.preventDefault();
    const lang = (e.currentTarget.closest('[lang]')?.getAttribute('lang') ?? 'ko') as keyof typeof MESSAGE;
    let copied = false;
    try {
      await navigator.clipboard.writeText(address);
      copied = true;
    } catch {
      copied = false;
    }
    setToast(copied ? `${MESSAGE[lang] ?? MESSAGE.ko}: ${address}` : address);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 3500);
  };

  return (
    <>
      <a href={url} onClick={onClick} className={className} aria-label={label}>
        {children}
      </a>
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] max-w-[calc(100vw-2rem)] px-5 py-3 rounded-full bg-text-primary text-white text-sm shadow-lg break-all text-center"
        >
          ✓ {toast}
        </div>
      )}
    </>
  );
}
