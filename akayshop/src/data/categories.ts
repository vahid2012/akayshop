export type Category = {
  slug: string;
  name: string;
  group: 'آرایشی' | 'مراقبت پوست' | 'مو و بدن';
  description: string;
  image: string;
  imageAlt: string;
  brands: string[];
};

const px = (id: number, w = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const CATEGORIES: Category[] = [
  {
    slug: 'lip-products',
    name: 'محصولات لب',
    group: 'آرایشی',
    description:
      'خرید عمده رژ لب و محصولات لب برندهای ترکیه شامل گلدن رز، فلورمار و پاستل با حداقل ۵ عدد از هر محصول.',
    image: px(4022309),
    imageAlt: 'تصویر نمایشی گروه محصولات لب؛ سه رژ لب روی سطح سفید',
    brands: ['golden-rose', 'flormar', 'pastel', 'gabrini', 'note-cosmetics'],
  },
  {
    slug: 'foundation-concealer',
    name: 'کرم پودر و کانسیلر',
    group: 'آرایشی',
    description:
      'تأمین عمده کرم پودر، پنکیک و کانسیلر برندهای ترکیه برای فروشگاه‌های آرایشی و سالن‌های زیبایی.',
    image: px(7256102),
    imageAlt: 'تصویر نمایشی گروه کرم پودر و کانسیلر روی پس‌زمینه بژ',
    brands: ['golden-rose', 'flormar', 'note-cosmetics', 'pastel'],
  },
  {
    slug: 'mascara-eye-makeup',
    name: 'ریمل و آرایش چشم',
    group: 'آرایشی',
    description:
      'خرید عمده ریمل، سایه چشم و محصولات آرایش چشم برندهای ترکیه؛ استعلام قیمت و موجودی از ترکیه.',
    image: px(4938513),
    imageAlt: 'تصویر نمایشی ریمل و هایلایتر روی سطح سنگی',
    brands: ['golden-rose', 'flormar', 'pastel'],
  },
  {
    slug: 'eyebrow-eyeliner',
    name: 'محصولات ابرو و خط چشم',
    group: 'آرایشی',
    description:
      'تأمین عمده مداد ابرو، خط چشم و محصولات مرتبط برندهای ترکیه با حداقل سفارش ۵ عدد.',
    image: px(7670759),
    imageAlt: 'تصویر نمایشی لوازم آرایش چشم روی پس‌زمینه بژ',
    brands: ['golden-rose', 'flormar', 'note-cosmetics'],
  },
  {
    slug: 'face-powder-blush',
    name: 'پودر صورت و رژگونه',
    group: 'آرایشی',
    description:
      'خرید عمده پودر صورت، رژگونه و هایلایتر برندهای ترکیه برای پخش‌کنندگان و فروشگاه‌های آرایشی.',
    image: px(7290611),
    imageAlt: 'تصویر نمایشی محصولات آرایشی شامل سایه و رژگونه روی سطح سفید',
    brands: ['golden-rose', 'flormar', 'pastel', 'gabrini'],
  },
  {
    slug: 'skincare',
    name: 'مراقبت از پوست',
    group: 'مراقبت پوست',
    description:
      'محصولات مراقبت پوست ترکیه؛ خرید عمده اسکین‌کر برندهایی مانند د پیورست سالوشنز، مارودرم و درموسکین.',
    image: px(7691166),
    imageAlt: 'تصویر نمایشی محصولات مراقبت از پوست روی سطح سفید',
    brands: ['the-purest-solutions', 'maruderm', 'dermoskin', 'cosmed', 'farmasi'],
  },
  {
    slug: 'cleansers',
    name: 'پاک‌کننده و شوینده صورت',
    group: 'مراقبت پوست',
    description:
      'خرید عمده شوینده و پاک‌کننده‌های صورت برندهای ترکیه؛ استعلام قیمت و موجودی از ترکیه.',
    image: px(8101520),
    imageAlt: 'تصویر نمایشی محصولات پاک‌کننده پوست در نور طبیعی',
    brands: ['the-purest-solutions', 'dermoskin', 'cosmed', 'maruderm'],
  },
  {
    slug: 'serums-moisturizers',
    name: 'سرم و مرطوب‌کننده',
    group: 'مراقبت پوست',
    description:
      'تأمین عمده سرم‌ها و مرطوب‌کننده‌های پوست برندهای ترکیه برای فروشگاه‌ها و پخش‌کنندگان.',
    image: px(8100691),
    imageAlt: 'تصویر نمایشی شیشه‌های سرم و محصولات مراقبت پوست',
    brands: ['the-purest-solutions', 'maruderm', 'dermoskin', 'farmasi'],
  },
  {
    slug: 'sunscreen',
    name: 'ضدآفتاب',
    group: 'مراقبت پوست',
    description:
      'خرید عمده ضدآفتاب برندهای ترکیه با حداقل ۵ عدد از هر محصول؛ استعلام قیمت از طریق واتساپ.',
    image: px(12352170),
    imageAlt: 'تصویر نمایشی بطری‌های محصولات مراقبت پوست با سایه‌های ملایم',
    brands: ['the-purest-solutions', 'dermoskin', 'cosmed'],
  },
  {
    slug: 'hair-care',
    name: 'مراقبت از مو',
    group: 'مو و بدن',
    description:
      'خرید عمده شامپو و محصولات مراقبت از مو ترکیه شامل بیوکسین؛ حداقل سفارش ۵ عدد از هر محصول.',
    image: px(4202328),
    imageAlt: 'تصویر نمایشی محصولات شامپو و مراقبت مو روی قفسه سنگی',
    brands: ['bioxcin', 'cosmed', 'farmasi'],
  },
  {
    slug: 'body-care',
    name: 'مراقبت از بدن',
    group: 'مو و بدن',
    description:
      'تأمین عمده لوسیون، کرم بدن و محصولات مراقبت از بدن برندهای ترکیه برای فروشگاه‌های آرایشی.',
    image: px(7691159),
    imageAlt: 'تصویر نمایشی محصولات مراقبت بدن با ظاهر مینیمال',
    brands: ['farmasi', 'cosmed'],
  },
  {
    slug: 'personal-hygiene',
    name: 'بهداشت شخصی',
    group: 'مو و بدن',
    description:
      'خرید عمده محصولات بهداشتی و مراقبت شخصی برندهای ترکیه؛ استعلام قیمت و موجودی از ترکیه.',
    image: px(7691161),
    imageAlt: 'تصویر نمایشی ظروف بهداشتی و مراقبت شخصی',
    brands: ['farmasi', 'cosmed'],
  },
];

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
