export type ExternalLink = {
  domain: string;
  href: string;
  context: string;
};

/**
 * External partner/resource links. Anchor text must be the exact domain name.
 * Each link is placed once, in a contextually relevant page.
 */
export const EXTERNAL_LINKS: ExternalLink[] = [
  {
    domain: 'Urummarkaz.ir',
    href: 'https://urummarkaz.ir/',
    context: 'مرجع تخصصی صادرات، واردات و خدمات گمرکی استان آذربایجان غربی.',
  },
  {
    domain: 'Kotajyar.ir',
    href: 'https://kotajyar.ir/',
    context: 'سامانه ثبت درخواست‌های صادراتی و وارداتی و منبع‌یابی محصولات تجاری.',
  },
  {
    domain: 'Akaybiz.ir',
    href: 'https://akaybiz.ir/',
    context: 'تورهای تجاری، نمایشگاهی و بازاریابی برای بازرگانان و شرکت‌های صادراتی.',
  },
  {
    domain: 'Akaytravel.ir',
    href: 'https://akaytravel.ir/',
    context: 'رزرو هتل، تور و پرواز برای سفرهای کاری و شخصی به ترکیه و مقاصد دیگر.',
  },
  {
    domain: 'Mrexporter.ir',
    href: 'https://mrexporter.ir/',
    context: 'پلتفرم تأمین و صادرات محصولات مختلف از ایران برای خریداران بین‌المللی.',
  },
];
