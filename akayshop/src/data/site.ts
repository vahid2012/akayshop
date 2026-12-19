export const SITE = {
  name: 'آکای شاپ',
  nameLatin: 'AkayShop',
  domain: 'https://akayshop.ir',
  url: 'https://akayshop.ir',
  slogan: 'آکای شاپ؛ تأمین عمده محصولات آرایشی و بهداشتی اورجینال ترکیه',
  description:
    'آکای شاپ تأمین‌کننده عمده محصولات آرایشی و بهداشتی اورجینال ترکیه برای فروشگاه‌های آرایشی، سالن‌های زیبایی و پخش‌کنندگان در ایران است. حداقل سفارش ۵ عدد از هر محصول.',
  whatsapp: 'https://wa.me/989143403431',
  whatsappNumberDisplay: '0914 340 3431',
  mobile: '09143403431',
  contactPerson: 'آقای آکای',
  address: 'ایران، استان آذربایجان غربی، ارومیه، خیابان آزادگان، خیابان تیلا، پلاک ۹',
  minOrderQty: 5,
  deliveryTime: '۷ تا ۱۰ روز کاری از ترکیه، پس از تأیید سفارش و شرایط تأمین و ارسال.',
} as const;

export const OG_IMAGE =
  'https://images.pexels.com/photos/3552894/pexels-photo-3552894.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630&fit=crop';

export type NavItem = { href: string; label: string };

export const MAIN_NAV: NavItem[] = [
  { href: '/brands/', label: 'برندها' },
  { href: '/categories/', label: 'دسته‌بندی محصولات' },
  { href: '/wholesale-order/', label: 'ثبت سفارش عمده' },
  { href: '/articles/', label: 'مقالات' },
  { href: '/about/', label: 'درباره ما' },
  { href: '/contact/', label: 'تماس' },
];
