export type Brand = {
  slug: string;
  name: string;
  namePersian: string;
  origin: string;
  focus: string;
  description: string[];
  relatedSlugs: string[];
};

export const BRANDS: Brand[] = [
  {
    slug: 'golden-rose',
    name: 'Golden Rose',
    namePersian: 'گلدن رز',
    origin: 'ترکیه',
    focus: 'محصولات آرایشی',
    description: [
      'گلدن رز (Golden Rose) برندی ترک در حوزه محصولات آرایشی است که در بازار ایران نیز شناخته‌شده است. رژ لب، محصولات چشم و کرم پودر از پرتقاضاترین گروه‌های این برند در سفارش‌های عمده هستند.',
      'آکای شاپ امکان استعلام قیمت و تأمین عمده محصولات گلدن رز از ترکیه را فراهم می‌کند. برای مشاهده سایر برندهای آرایشی ترکیه به صفحه برندهای آکای شاپ مراجعه کنید.',
    ],
    relatedSlugs: ['flormar', 'pastel', 'gabrini'],
  },
  {
    slug: 'flormar',
    name: 'Flormar',
    namePersian: 'فلورمار',
    origin: 'ترکیه',
    focus: 'محصولات آرایشی و لاک ناخن',
    description: [
      'فلورمار (Flormar) از برندهای شناخته‌شده محصولات آرایشی ترکیه است که محصولاتی در حوزه محصولات لب، آرایش چشم و صورت ارائه می‌کند.',
      'برای خرید عمده فلورمار می‌توانید فهرست محصولات موردنیاز خود را ثبت کنید تا پس از بررسی، قیمت و موجودی از ترکیه اعلام شود.',
    ],
    relatedSlugs: ['golden-rose', 'note-cosmetics', 'pastel'],
  },
  {
    slug: 'pastel',
    name: 'Pastel',
    namePersian: 'پاستل',
    origin: 'ترکیه',
    focus: 'محصولات آرایشی',
    description: [
      'پاستل (Pastel) برندی ترک در حوزه محصولات آرایشی است و محصولاتی برای آرایش صورت، لب و چشم ارائه می‌دهد.',
      'خرید عمده محصولات پاستل با حداقل ۵ عدد از هر محصول انجام می‌شود؛ برای استعلام قیمت و موجودی از طریق واتساپ در تماس باشید.',
    ],
    relatedSlugs: ['golden-rose', 'flormar', 'gabrini'],
  },
  {
    slug: 'farmasi',
    name: 'Farmasi',
    namePersian: 'فارماسی',
    origin: 'ترکیه',
    focus: 'محصولات آرایشی، مراقبت پوست و بهداشتی',
    description: [
      'فارماسی (Farmasi) برندی ترک با سبد محصولاتی شامل محصولات آرایشی، مراقبت پوست و محصولات بهداشتی است.',
      'پخش عمده محصولات فارماسی در ایران نیازمند استعلام نرخ و موجودی از ترکیه است؛ فهرست درخواست خود را ثبت کنید تا پس از بررسی پاسخ دریافت کنید.',
    ],
    relatedSlugs: ['the-purest-solutions', 'cosmed', 'maruderm'],
  },
  {
    slug: 'the-purest-solutions',
    name: 'The Purest Solutions',
    namePersian: 'د پیورست سالوشنز',
    origin: 'ترکیه',
    focus: 'مراقبت از پوست',
    description: [
      'د پیورست سالوشنز (The Purest Solutions) برندی ترک با تمرکز بر محصولات مراقبت از پوست، به‌ویژه سرم‌ها، است.',
      'اگر فروشگاه آرایشی یا سالن زیبایی هستید و به دنبال تأمین‌کننده لوازم آرایشی و بهداشتی ترکیه در حوزه اسکین‌کر هستید، فهرست محصولات این برند را برای استعلام ارسال کنید.',
    ],
    relatedSlugs: ['maruderm', 'dermoskin', 'cosmed'],
  },
  {
    slug: 'maruderm',
    name: 'Maruderm',
    namePersian: 'مارودرم',
    origin: 'ترکیه',
    focus: 'مراقبت از پوست',
    description: [
      'مارودرم (Maruderm) برندی ترک در حوزه محصولات مراقبت از پوست است که محصولات متنوعی برای انواع پوست ارائه می‌دهد.',
      'برای بررسی امکان تأمین عمده محصولات مارودرم از ترکیه، لیست محصولات موردنیاز خود را از طریق واتساپ ارسال کنید.',
    ],
    relatedSlugs: ['the-purest-solutions', 'dermoskin', 'farmasi'],
  },
  {
    slug: 'cosmed',
    name: 'Cosmed',
    namePersian: 'کازمد',
    origin: 'ترکیه',
    focus: 'مراقبت از پوست و بهداشت',
    description: [
      'کازمد (Cosmed) برندی ترک است که در حوزه محصولات مراقبت از پوست و محصولات بهداشتی فعالیت می‌کند.',
      'تأمین عمده محصولات کازمد پس از استعلام قیمت و موجودی از ترکیه و تأیید شرایط سفارش انجام می‌شود.',
    ],
    relatedSlugs: ['the-purest-solutions', 'dermoskin', 'farmasi'],
  },
  {
    slug: 'dermoskin',
    name: 'Dermoskin',
    namePersian: 'درموسکین',
    origin: 'ترکیه',
    focus: 'مراقبت تخصصی از پوست',
    description: [
      'درموسکین (Dermoskin) برندی ترک در حوزه محصولات مراقبت از پوست است و محصولات آن در گروه اسکین‌کر قرار می‌گیرد.',
      'برای استعلام عمده محصولات درموسکین، نام محصولات و تعداد موردنیاز (حداقل ۵ عدد از هر محصول) را برای ما ارسال کنید.',
    ],
    relatedSlugs: ['the-purest-solutions', 'maruderm', 'cosmed'],
  },
  {
    slug: 'bioxcin',
    name: 'Bioxcin',
    namePersian: 'بیوکسین',
    origin: 'ترکیه',
    focus: 'مراقبت از مو',
    description: [
      'بیوکسین (Bioxcin) برندی ترک با تمرکز بر محصولات مراقبت از مو است و در بازار ایران نیز شناخته‌شده است.',
      'خرید عمده محصولات بیوکسین از ترکیه با حداقل ۵ عدد از هر محصول انجام می‌شود؛ برای استعلام قیمت و موجودی در واتساپ پیام دهید.',
    ],
    relatedSlugs: ['cosmed', 'farmasi', 'the-purest-solutions'],
  },
  {
    slug: 'gabrini',
    name: 'Gabrini',
    namePersian: 'گابرینی',
    origin: 'ترکیه',
    focus: 'محصولات آرایشی',
    description: [
      'گابرینی (Gabrini) برندی ترک در حوزه محصولات آرایشی است که محصولات متنوعی برای آرایش صورت و لب ارائه می‌دهد.',
      'برای تأمین عمده محصولات گابرینی از ترکیه، فهرست محصولات را ثبت کنید تا قیمت و موجودی پس از بررسی اعلام شود.',
    ],
    relatedSlugs: ['golden-rose', 'pastel', 'flormar'],
  },
  {
    slug: 'note-cosmetics',
    name: 'Note Cosmetics',
    namePersian: 'نوت کاسمتیکس',
    origin: 'ترکیه',
    focus: 'محصولات آرایشی',
    description: [
      'نوت کاسمتیکس (Note Cosmetics) برندی ترک در حوزه محصولات آرایشی است و محصولات آن شامل آرایش صورت، لب و چشم می‌شود.',
      'خرید عمده محصولات نوت با استعلام قیمت از ترکیه و پس از تأیید شرایط ارسال انجام می‌شود.',
    ],
    relatedSlugs: ['flormar', 'golden-rose', 'pastel'],
  },
];

export function getBrand(slug: string): Brand | undefined {
  return BRANDS.find((b) => b.slug === slug);
}

const px = (id: number, w = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

/**
 * Illustrative (non-product) imagery per brand, matched to each brand's focus.
 * These are NOT photos of the brands' actual products.
 */
export const BRAND_IMAGES: Record<string, { image: string; imageAlt: string }> = {
  'golden-rose': {
    image: px(40949045),
    imageAlt: 'تصویر نمایشی مجموعه محصولات آرایشی شامل کرم پودر، پالت و شانیه',
  },
  flormar: {
    image: px(1470165),
    imageAlt: 'تصویر نمایشی براش آرایشی و ظرف کرم روی پس‌زمینه پاستلی',
  },
  pastel: {
    image: px(7810600),
    imageAlt: 'تصویر نمایشی ردیف رژ لب‌های رنگی روی سطح سنگی',
  },
  farmasi: {
    image: px(8101512),
    imageAlt: 'تصویر نمایشی بطری‌های قطره‌چکان و ظروف محصولات بهداشتی در نور طبیعی',
  },
  'the-purest-solutions': {
    image: px(8167170),
    imageAlt: 'تصویر نمایشی بطری‌های شیشه‌ای سرم و محصولات مراقبت پوست',
  },
  maruderm: {
    image: px(36698525),
    imageAlt: 'تصویر نمایشی ظرف کرم مراقبت پوست روی پس‌زمینه آبی',
  },
  cosmed: {
    image: px(10221846),
    imageAlt: 'تصویر نمایشی محصولات مراقبت پوست و بهداشتی کنار روشویی',
  },
  dermoskin: {
    image: px(7321496),
    imageAlt: 'تصویر نمایشی دست در حال برداشتن کرم از ظرف مراقبت پوست',
  },
  bioxcin: {
    image: px(3735657),
    imageAlt: 'تصویر نمایشی بطری‌های شامپو و نرم‌کننده مو روی قفسه',
  },
  gabrini: {
    image: px(7810570),
    imageAlt: 'تصویر نمایشی سه رژ لب رنگی روی سطح سبز',
  },
  'note-cosmetics': {
    image: px(9859962),
    imageAlt: 'تصویر نمایشی پالت سایه چشم و گلاس لب',
  },
};

export function getBrandImage(slug: string): { image: string; imageAlt: string } {
  return (
    BRAND_IMAGES[slug] ?? {
      image: px(7691166),
      imageAlt: 'تصویر نمایشی محصولات مراقبت از پوست',
    }
  );
}
