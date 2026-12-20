import { z } from 'zod';

export type Language = 'en' | 'ar';
export type MenuCategory = 'sweets' | 'savory' | 'cakes' | 'drinks';
export type ServiceKey = 'delivery' | 'nocontact' | 'takeaway' | 'dinein' | 'onsite';
export type SeatingArea = 'terrace' | 'indoor';
export type ImageKey =
  | 'dubai-crepe'
  | 'fruits-waffle'
  | 'savory-crepe'
  | 'lavina-cheesecake'
  | 'garden-patio'
  | 'storefront';

export interface LocalizedMenuText {
  name: string;
  desc: string;
  tag: string;
}

export interface MenuItem {
  id: string;
  cat: MenuCategory;
  price: number;
  imageKey: ImageKey;
  visualVariant?: 'photo' | 'fettuccine' | 'cocoa-cake' | 'brownie' | 'smoothie' | 'hot-choc' | 'coffee';
  en: LocalizedMenuText;
  ar: LocalizedMenuText;
}

export interface ServiceOption {
  key: ServiceKey;
  label: Record<Language, string>;
  perk: Record<Language, string>;
}

export interface OrderPreviewLine {
  id: string;
  name: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface OrderPreviewResult {
  service: ServiceKey;
  lang: Language;
  lines: OrderPreviewLine[];
  itemCount: number;
  subtotal: number;
  freeDeliveryThreshold: number;
  freeDeliveryQualified: boolean;
  remainingForFreeDelivery: number;
  deliveryFeeEstimate: number;
  totalEstimate: number;
  whatsappUrl: string;
}

export interface ReservationRecord {
  reference: string;
  name: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  seatingArea: SeatingArea;
  notes: string;
  lang: Language;
  createdAt: string;
  whatsappUrl: string;
}

export const WHATSAPP_NUMBER = '962798360008';
export const BRANCH_PHONE_DISPLAY = '+962 7 9836 0008';
export const BRANCH_PHONE_TEL = 'tel:+962798360008';
export const GOOGLE_MAPS_URL = 'https://www.google.com/maps/place/Crepello/@32.5351616,35.8518038,17z';
export const TALABAT_URL = 'https://www.talabat.com/jordan/crepello';
export const CAREEM_URL = 'https://www.careem.com/en-jo/food/city/irbid/brand/crepello-1031020/';
export const FREE_DELIVERY_THRESHOLD_JOD = 12;
export const STANDARD_DELIVERY_FEE_JOD = 1.5;

export const I18N = {
  en: {
    brandName: 'Crepello',
    brandLoc: 'University St, Irbid',
    navMenu: 'Menu',
    navServices: 'Service Options',
    navVisit: 'Visit Us',
    navReserve: 'Group Booking',
    navBag: 'Order Bag',
    langSwitchLabel: 'العربية',
    heroRating: '4.8 (5,989+ Reviews)',
    heroHours: 'Open Today until 1:00 AM',
    heroTitle: 'Crave-worthy crepes, waffles & coffee — crafted fresh in 3D layers of flavor.',
    heroSubtitle:
      'From crispy pistachio Dubai Chocolate Crepes and Basque La Vina Cheesecake to savory Pizza Crepes on University Street, Irbid.',
    serviceLabel: 'Choose your service option:',
    ctaOrderMenu: 'Build Your Order',
    ctaWhatsappDirect: 'WhatsApp Order',
    ctaDirections: 'Get Directions',
    ctaReserveGroup: 'Reserve Group Table',
    floatBadgeTop: 'Freshly Drizzled',
    quickStat1Label: 'Best Seller',
    quickStat1Val: 'Dubai Crepe',
    menuHeading: 'Order Crepello’s Best Sellers',
    menuSubheading:
      'Hover or tap any 3D dish card to add it to your order bag, then send directly via WhatsApp.',
    promoBadge: 'Free delivery over 12 JOD',
    tabSweets: 'Sweet Crepes & Waffles',
    tabSavory: 'Savory & Pizza Crepes',
    tabCakes: 'Cakes & Cheesecake',
    tabDrinks: 'Coffee & Smoothies',
    patioHeading: 'Garden Patio, Group Tables & Contactless Delivery',
    patioCopy:
      'Whether you’re grabbing a quick takeaway coffee between lectures, hosting a birthday at our long indoor table, or relaxing under the ivy lights, Crepello is built for every moment.',
    svcCard1Title: 'No-contact delivery',
    svcCard1Desc: 'Tamper-sealed packaging dropped at your door.',
    svcCard2Title: 'Express Takeaway',
    svcCard2Desc: 'Pre-order on WhatsApp and skip the counter line.',
    svcCard3Title: 'Dine-in Terrace',
    svcCard3Desc: 'Indoor booths and lush outdoor garden seating.',
    svcCard4Title: 'On-site Services',
    svcCard4Desc: 'Group table reservations & dessert platters.',
    svcCard4Action: 'Book a table',
    visitHeading: 'Visit Crepello — University Street',
    visitBadge: 'Irbid, Jordan',
    addrLabel: 'Address',
    addrVal: 'University Street (شارع الجامعة), Irbid',
    phoneLabel: 'Phone & WhatsApp',
    hoursLabel: 'Opening Hours',
    hoursVal: 'Sat–Thu: 8:45 AM – 1:00 AM · Fri: 3:30 PM – 1:00 AM',
    appsLabel: 'Delivery Partners',
    appsVal: 'Talabat · Careem Food · Direct WhatsApp',
    btnOpenMap: 'Open in Google Maps',
    btnCallNow: 'Call Branch',
    guestQuote:
      '“Best dessert spot in Irbid! The Dubai Chocolate Crepe and La Vina cheesecake are unmatched, and the outdoor garden seating is super cozy.”',
    guestAuthor: 'Google & Talabat Verified Guest · 4.8 rating',
    footerCopy: '© 2026 Crepello — University Street, Irbid, Jordan',
    bagTitle: 'Your Crepello Order',
    bagEmpty:
      'Your order bag is empty. Add your favorite crepes, waffles, or drinks from the menu!',
    bagSubtotalLabel: 'Subtotal',
    bagDeliveryLabel: 'Delivery Estimate',
    bagDeliveryFree: 'Free',
    bagTotalLabel: 'Estimated Total',
    bagServiceLabel: 'Service Mode',
    bagFreeProgressPrefix: 'Add',
    bagFreeProgressSuffix: 'more for free Irbid delivery',
    bagFreeUnlocked: 'Free delivery unlocked (orders over 12 JOD)',
    bagCheckoutBtn: 'Send Order via WhatsApp',
    bagClearBtn: 'Clear Bag',
    addBtn: 'Add to Order',
    addedToast: 'Added to your order bag',
    currency: 'JOD',
    reserveTitle: 'Reserve a Group Table',
    reserveSubtitle:
      'Hosting a birthday, study night, or family gathering? Send your details and we will confirm promptly.',
    reserveName: 'Full Name',
    reserveNamePh: 'e.g. Tariq Al-Mansour',
    reservePhone: 'Phone / WhatsApp Number',
    reservePhonePh: '+962 7X XXX XXXX',
    reserveGuests: 'Guests',
    reserveDate: 'Preferred Date',
    reserveTime: 'Preferred Time',
    reserveArea: 'Seating Area',
    reserveAreaTerrace: 'Garden Terrace',
    reserveAreaIndoor: 'Indoor Long Table',
    reserveNotes: 'Platter or Celebration Notes (Optional)',
    reserveNotesPh: 'Birthday candle, pistachio platter, seating preference...',
    reserveSubmit: 'Confirm Reservation Request',
    reserveSubmitting: 'Sending request...',
    reserveClose: 'Close',
    reserveReset: 'Book another table',
    reserveSuccessTitle: 'Reservation Request Received',
    reserveSuccessRef: 'Reference',
    reserveWhatsappBtn: 'Send Confirmation on WhatsApp',
    reserveToast: 'Reservation request saved',
    errorRequired: 'Please complete all required fields with valid details.',
    removeLabel: 'Remove',
    pickupZeroFee: '0.00 JOD (No fee)',
  },
  ar: {
    brandName: 'كريبيلو',
    brandLoc: 'شارع الجامعة، إربد',
    navMenu: 'المنيو',
    navServices: 'خيارات الخدمة',
    navVisit: 'موقعنا',
    navReserve: 'حجز المجموعات',
    navBag: 'سلة الطلب',
    langSwitchLabel: 'English',
    heroRating: '4.8 (+5,989 تقييم)',
    heroHours: 'مفتوح اليوم حتى 1:00 صباحاً',
    heroTitle: 'أشهى كريب ووافل وقهوة مختصة في إربد — بطبقات غنية وتوصيل ساخن.',
    heroSubtitle:
      'من كريب شوكولاتة دبي المقرمش وتشيزكيك لافينا إلى كريب البيتزا وتوست الدجاج في فرع شارع الجامعة، إربد.',
    serviceLabel: 'اختر طريقة الخدمة المناسبة:',
    ctaOrderMenu: 'جهّز طلبك الآن',
    ctaWhatsappDirect: 'اطلب عبر واتساب',
    ctaDirections: 'اتجاهات الموقع',
    ctaReserveGroup: 'احجز طاولة مجموعة',
    floatBadgeTop: 'طازج يومياً',
    quickStat1Label: 'الأكثر طلباً',
    quickStat1Val: 'كريب دبي',
    menuHeading: 'اطلب من الأكثر مبيعاً في كريبيلو',
    menuSubheading: 'اضغط على أي طبق لإضافته إلى سلتك، ثم أرسل الطلب مباشرة عبر واتساب.',
    promoBadge: 'توصيل مجاني للطلبات فوق 12 د.أ',
    tabSweets: 'الكريب والوافل الحلو',
    tabSavory: 'الكريب المالح والبيتزا',
    tabCakes: 'الكيك والتشيزكيك',
    tabDrinks: 'القهوة والسموذي',
    patioHeading: 'تراس الحديقة، طاولات المجموعات والتوصيل الآمن',
    patioCopy:
      'سواء كنت تمر لقهوة سريعة بين المحاضرات، أو تحتفل مع أصدقائك على طاولتنا الطويلة، أو تستمتع بأجواء التراس المسائية، كريبيلو وجهتك الأولى في إربد.',
    svcCard1Title: 'توصيل بدون تلامس',
    svcCard1Desc: 'تغليف محكم يصل لباب منزلك بأمان.',
    svcCard2Title: 'استلام سفري سريع',
    svcCard2Desc: 'اطلب عبر واتساب واستلم بدون انتظار.',
    svcCard3Title: 'جلسات داخلية وخارجية',
    svcCard3Desc: 'جلسات مريحة وتراس أخضر دافئ.',
    svcCard4Title: 'خدمات الضيافة والمجموعات',
    svcCard4Desc: 'طاولات كبيرة للمناسبات والجمعات.',
    svcCard4Action: 'احجز الآن',
    visitHeading: 'زوروا كريبيلو — شارع الجامعة',
    visitBadge: 'إربد، الأردن',
    addrLabel: 'العنوان',
    addrVal: 'شارع الجامعة، إربد، الأردن',
    phoneLabel: 'الهاتف والواتساب',
    hoursLabel: 'ساعات العمل',
    hoursVal: 'السبت–الخميس: 8:45 ص – 1:00 ص · الجمعة: 3:30 م – 1:00 ص',
    appsLabel: 'شركاء التوصيل',
    appsVal: 'طلبات · كريم فود · واتساب مباشر',
    btnOpenMap: 'افتح في خرائط جوجل',
    btnCallNow: 'اتصل بالفرع',
    guestQuote:
      '“أزكى محل حلويات في إربد! كريب شوكولاتة دبي وتشيزكيك لافينا لا يُعلى عليهما، والجلسة الخارجية جداً مريحة.”',
    guestAuthor: 'تقييم موثق على جوجل وطلبات · 4.8',
    footerCopy: '© 2026 كريبيلو — شارع الجامعة، إربد، الأردن',
    bagTitle: 'سلة طلبك من كريبيلو',
    bagEmpty: 'سلتك فارغة حالياً. أضف الكريب أو الوافل أو مشروبك المفضل من المنيو!',
    bagSubtotalLabel: 'المجموع الفرعي',
    bagDeliveryLabel: 'تقدير التوصيل',
    bagDeliveryFree: 'مجاني',
    bagTotalLabel: 'الإجمالي التقديري',
    bagServiceLabel: 'طريقة الخدمة',
    bagFreeProgressPrefix: 'أضف',
    bagFreeProgressSuffix: 'للحصول على توصيل مجاني داخل إربد',
    bagFreeUnlocked: 'حصلت على توصيل مجاني (للطلبات فوق 12 د.أ)',
    bagCheckoutBtn: 'إرسال الطلب عبر واتساب',
    bagClearBtn: 'إفراغ السلة',
    addBtn: 'أضف للطلب',
    addedToast: 'تمت الإضافة إلى سلة الطلب',
    currency: 'د.أ',
    reserveTitle: 'حجز طاولة للمجموعات',
    reserveSubtitle: 'لديك عيد ميلاد، جلسة دراسة أو جمعة عائلية؟ أرسل تفاصيلك وسنؤكد حجزك بسرعة.',
    reserveName: 'الاسم الكامل',
    reserveNamePh: 'مثال: طارق المنصور',
    reservePhone: 'رقم الهاتف / واتساب',
    reservePhonePh: '+962 7X XXX XXXX',
    reserveGuests: 'عدد الأشخاص',
    reserveDate: 'التاريخ المفضل',
    reserveTime: 'الوقت المفضل',
    reserveArea: 'مكان الجلوس',
    reserveAreaTerrace: 'تراس الحديقة',
    reserveAreaIndoor: 'الطاولة الطويلة الداخلية',
    reserveNotes: 'ملاحظات الضيافة أو المناسبة (اختياري)',
    reserveNotesPh: 'شمعة عيد ميلاد، صينية حلويات فستق، تفضيل الجلوس...',
    reserveSubmit: 'تأكيد طلب الحجز',
    reserveSubmitting: 'جارٍ إرسال الطلب...',
    reserveClose: 'إغلاق',
    reserveReset: 'حجز طاولة أخرى',
    reserveSuccessTitle: 'تم استلام طلب الحجز',
    reserveSuccessRef: 'رقم المرجع',
    reserveWhatsappBtn: 'إرسال التأكيد عبر واتساب',
    reserveToast: 'تم حفظ طلب الحجز بنجاح',
    errorRequired: 'يرجى تعبئة جميع الحقول المطلوبة بشكل صحيح.',
    removeLabel: 'حذف',
    pickupZeroFee: '0.00 د.أ (بدون رسوم)',
  },
} as const;

export const SERVICE_OPTIONS: ServiceOption[] = [
  {
    key: 'delivery',
    label: { en: 'Delivery', ar: 'توصيل' },
    perk: {
      en: 'Hot & sealed doorstep delivery across Irbid in 30–40 mins via direct WhatsApp, Talabat, or Careem.',
      ar: 'توصيل سريع وساخن لجميع مناطق إربد خلال 30–40 دقيقة عبر واتساب أو طلبات وكريم.',
    },
  },
  {
    key: 'nocontact',
    label: { en: 'No-contact delivery', ar: 'توصيل بدون تلامس' },
    perk: {
      en: 'Tamper-sealed no-contact drop-off right at your door with digital WhatsApp confirmation.',
      ar: 'تغليف محكم وآمن مع توصيل بدون تلامس حتى باب بيتك وتأكيد فوري عبر واتساب.',
    },
  },
  {
    key: 'takeaway',
    label: { en: 'Takeaway', ar: 'استلام سفري' },
    perk: {
      en: 'Order ahead and pick up fresh from our University Street counter in 15 minutes.',
      ar: 'اطلب مسبقاً عبر واتساب واستلم طلبك طازجاً من فرع شارع الجامعة خلال 15 دقيقة.',
    },
  },
  {
    key: 'dinein',
    label: { en: 'Dine-in', ar: 'جلوس في المطعم' },
    perk: {
      en: 'Enjoy indoor booths or our ivy-lit outdoor garden patio open until 1:00 AM.',
      ar: 'استمتع بالجلسات الداخلية أو التراس الخارجي المزين بالإضاءة والزرع حتى 1:00 صباحاً.',
    },
  },
  {
    key: 'onsite',
    label: { en: 'On-site services', ar: 'حجوزات ومجموعات' },
    perk: {
      en: 'Hosting friends or family? Reserve our long group table & custom dessert platters.',
      ar: 'جمعة أصدقاء أو عائلة؟ احجز طاولتنا الطويلة مع تشكيلة ضيافة وحلويات مخصصة.',
    },
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'dubai-crepe',
    cat: 'sweets',
    price: 3.95,
    imageKey: 'dubai-crepe',
    visualVariant: 'photo',
    en: {
      name: 'Dubai Chocolate Crepe',
      desc: 'Crispy pistachio kunafa filling drizzled with rich Belgian milk chocolate & berries.',
      tag: 'Best Seller',
    },
    ar: {
      name: 'كريب شوكولاتة دبي',
      desc: 'محشو بكنافة الفستق المقرمشة ومغطى بالشوكولاتة البلجيكية الفاخرة.',
      tag: 'الأكثر طلباً',
    },
  },
  {
    id: 'fruits-waffle',
    cat: 'sweets',
    price: 4.5,
    imageKey: 'fruits-waffle',
    visualVariant: 'photo',
    en: {
      name: 'Belgian Chocolate & Fruits Waffle',
      desc: 'Golden crisp waffle topped with melted milk chocolate, fresh strawberry, kiwi & banana.',
      tag: 'Fan Favorite',
    },
    ar: {
      name: 'وافل الشوكولاتة والفواكه',
      desc: 'وافل ذهبي مقرمش مع شوكولاتة الحليب الذائبة والفراولة والكيوي والموز.',
      tag: 'مفضل الزبائن',
    },
  },
  {
    id: 'fettuccine-crepe',
    cat: 'sweets',
    price: 4.5,
    imageKey: 'dubai-crepe',
    visualVariant: 'fettuccine',
    en: {
      name: 'Fettuccine Crepe & Mini Pancakes',
      desc: 'Signature ribbon-cut crepe or mini pancake platter with chocolate crunch pearls.',
      tag: 'Shareable',
    },
    ar: {
      name: 'كريب فيتوتشيني وميني بانكيك',
      desc: 'شرائط الكريب أو الميني بانكيك الغنية بالشوكولاتة وكرات الكرنش.',
      tag: 'للمشاركة',
    },
  },
  {
    id: 'pello-toast',
    cat: 'savory',
    price: 4.95,
    imageKey: 'savory-crepe',
    visualVariant: 'photo',
    en: {
      name: 'Pello Chicken Toast & Salad',
      desc: 'Grilled chicken breast, cheddar & mozzarella, spicy BBQ sauce, served with fresh salad.',
      tag: 'Meal Deal',
    },
    ar: {
      name: 'توست دجاج بيلو مع سلطة',
      desc: 'صدر دجاج مشوي مع جبنة الشيدر والموزاريلا وصوص الباربكيو الحار وسلطة طازجة.',
      tag: 'وجبة متكاملة',
    },
  },
  {
    id: 'bbq-pizza-crepe',
    cat: 'savory',
    price: 5.95,
    imageKey: 'savory-crepe',
    visualVariant: 'photo',
    en: {
      name: 'BBQ Chicken Pizza Crepe',
      desc: 'Oven-baked savory crepe topped with grilled chicken, mozzarella, red onion & BBQ sauce.',
      tag: 'Oven Baked',
    },
    ar: {
      name: 'كريب بيتزا دجاج باربكيو',
      desc: 'كريب مالح مخبوز بالفرن مع الدجاج المشوي والموزاريلا والبصل الأحمر وصوص الباربكيو.',
      tag: 'مخبوز بالفرن',
    },
  },
  {
    id: 'cheesy-mushroom-crepe',
    cat: 'savory',
    price: 5.95,
    imageKey: 'savory-crepe',
    visualVariant: 'photo',
    en: {
      name: 'Cheesy Truffle Mushroom Crepe',
      desc: 'Three-cheese blend with fresh mushrooms, pesto & truffle cream in a savory crepe.',
      tag: 'Chef Pick',
    },
    ar: {
      name: 'كريب المشروم والترافل بالجبن',
      desc: 'مزيج ثلاث أجبان مع الفطر الطازج وصلصة البيستو وكريمة الترافل.',
      tag: 'اختيار الشيف',
    },
  },
  {
    id: 'lavina-cake',
    cat: 'cakes',
    price: 3.75,
    imageKey: 'lavina-cheesecake',
    visualVariant: 'photo',
    en: {
      name: 'La Vina Basque Cheesecake',
      desc: 'Creamy caramelized Basque cheesecake served with pistachio, caramel or chocolate dip.',
      tag: 'Top Rated',
    },
    ar: {
      name: 'تشيزكيك لافينا الباسكية',
      desc: 'تشيزكيك كريمية مكرملة تقدم مع صوص الفستق أو الكراميل أو الشوكولاتة.',
      tag: 'الأعلى تقييماً',
    },
  },
  {
    id: 'choc-layer-cake',
    cat: 'cakes',
    price: 3.5,
    imageKey: 'lavina-cheesecake',
    visualVariant: 'cocoa-cake',
    en: {
      name: 'Triple Chocolate Layer Cake',
      desc: 'Moist dark cocoa sponge layered with silky Belgian ganache.',
      tag: 'Rich Cocoa',
    },
    ar: {
      name: 'كيك الشوكولاتة الثلاثية',
      desc: 'طبقات كيك الكاكاو الغني مع جاناش الشوكولاتة البلجيكية الناعمة.',
      tag: 'شوكولاتة غنية',
    },
  },
  {
    id: 'pistachio-brownie',
    cat: 'cakes',
    price: 3.95,
    imageKey: 'dubai-crepe',
    visualVariant: 'brownie',
    en: {
      name: 'Pistachio Ice Cream Brownie',
      desc: 'Warm fudge brownie topped with vanilla gelato, milk chocolate & crushed pistachio.',
      tag: 'Warm & Cold',
    },
    ar: {
      name: 'براوني الفستق مع الآيس كريم',
      desc: 'براوني دافئ مع آيس كريم الفانيلا وشوكولاتة الحليب والفستق الحلبي.',
      tag: 'دافئ وبارد',
    },
  },
  {
    id: 'tropical-smoothie',
    cat: 'drinks',
    price: 2.95,
    imageKey: 'fruits-waffle',
    visualVariant: 'smoothie',
    en: {
      name: 'Mango Strawberry Smoothie',
      desc: 'Refreshing icy blend of ripe mango, strawberry swirl & chia.',
      tag: 'Refreshing',
    },
    ar: {
      name: 'سموذي المانجو والفراولة',
      desc: 'مزيج مثلج ومنعش من المانجو الناضجة والفراولة وبذور الشيا.',
      tag: 'منعش',
    },
  },
  {
    id: 'pistachio-hot-choc',
    cat: 'drinks',
    price: 4.5,
    imageKey: 'lavina-cheesecake',
    visualVariant: 'hot-choc',
    en: {
      name: 'Pistachio Hot Chocolate',
      desc: 'Pure melted pistachio chocolate steamed with velvety milk.',
      tag: 'Signature',
    },
    ar: {
      name: 'هوت شوكليت بالفستق',
      desc: 'شوكولاتة الفستق الفاخرة ممزوجة بالحليب المبخر الساخن.',
      tag: 'مميز',
    },
  },
  {
    id: 'americano-coffee',
    cat: 'drinks',
    price: 2.25,
    imageKey: 'storefront',
    visualVariant: 'coffee',
    en: {
      name: 'Freshly Brewed Americano',
      desc: 'Smooth, aromatic espresso over hot water — pairs perfectly with La Vina.',
      tag: 'Daily Brew',
    },
    ar: {
      name: 'أمريكانو طازج',
      desc: 'إسبريسو غني ومتوازن مع الماء الساخن — مثالي بجانب الحلويات.',
      tag: 'قهوة يومية',
    },
  },
];

export const orderPreviewSchema = z.object({
  items: z
    .array(
      z.object({
        id: z.string().min(1).max(64),
        quantity: z.number().int().min(1).max(50),
      }),
    )
    .max(30),
  service: z.enum(['delivery', 'nocontact', 'takeaway', 'dinein', 'onsite']).default('delivery'),
  lang: z.enum(['en', 'ar']).default('en'),
});

export const reservationSchema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z
    .string()
    .trim()
    .min(7)
    .max(24)
    .regex(/^[+0-9\s()-]+$/),
  guests: z.number().int().min(2).max(30),
  date: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().trim().regex(/^\d{2}:\d{2}$/),
  seatingArea: z.enum(['terrace', 'indoor']),
  notes: z.string().trim().max(400).optional().default(''),
  lang: z.enum(['en', 'ar']).default('en'),
});

export type OrderPreviewInput = z.infer<typeof orderPreviewSchema>;
export type ReservationInput = z.infer<typeof reservationSchema>;

export function buildWhatsAppDirectUrl(lang: Language): string {
  const message =
    lang === 'ar'
      ? 'مرحباً كريبيلو، أود تقديم طلب جديد.'
      : 'Hello Crepello, I would like to place an order.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppOrderUrl(preview: Omit<OrderPreviewResult, 'whatsappUrl'>): string {
  const dict = I18N[preview.lang];
  const serviceOption = SERVICE_OPTIONS.find((s) => s.key === preview.service);
  const serviceLabel = serviceOption ? serviceOption.label[preview.lang] : preview.service;

  if (preview.lines.length === 0) {
    return buildWhatsAppDirectUrl(preview.lang);
  }

  const header =
    preview.lang === 'ar'
      ? `مرحباً كريبيلو (${serviceLabel}):`
      : `Hello Crepello (${serviceLabel}):`;
  const lines = preview.lines.map(
    (line) => `${line.quantity}x ${line.name} (${line.lineTotal.toFixed(2)} ${dict.currency})`,
  );
  const deliveryLine =
    preview.service === 'delivery' || preview.service === 'nocontact'
      ? `${dict.bagDeliveryLabel}: ${
          preview.freeDeliveryQualified
            ? dict.bagDeliveryFree
            : `${preview.deliveryFeeEstimate.toFixed(2)} ${dict.currency}`
        }`
      : `${dict.bagServiceLabel}: ${serviceLabel}`;
  const totalLine = `${dict.bagTotalLabel}: ${preview.totalEstimate.toFixed(2)} ${dict.currency}`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    [header, ...lines, deliveryLine, totalLine].join('\n'),
  )}`;
}

export function buildWhatsAppReservationUrl(record: Omit<ReservationRecord, 'whatsappUrl'>): string {
  const areaLabel =
    record.seatingArea === 'terrace'
      ? record.lang === 'ar'
        ? 'تراس الحديقة'
        : 'Garden Terrace'
      : record.lang === 'ar'
        ? 'الطاولة الطويلة الداخلية'
        : 'Indoor Long Table';

  const lines =
    record.lang === 'ar'
      ? [
          `مرحباً كريبيلو، أرغب بتأكيد حجز مجموعة (${record.reference}):`,
          `الاسم: ${record.name}`,
          `الهاتف: ${record.phone}`,
          `عدد الأشخاص: ${record.guests}`,
          `التاريخ والوقت: ${record.date} — ${record.time}`,
          `مكان الجلوس: ${areaLabel}`,
          ...(record.notes ? [`ملاحظات: ${record.notes}`] : []),
        ]
      : [
          `Hello Crepello, I would like to confirm a group reservation (${record.reference}):`,
          `Name: ${record.name}`,
          `Phone: ${record.phone}`,
          `Guests: ${record.guests}`,
          `Date & Time: ${record.date} at ${record.time}`,
          `Seating Area: ${areaLabel}`,
          ...(record.notes ? [`Notes: ${record.notes}`] : []),
        ];

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function computeOrderPreview(input: OrderPreviewInput): OrderPreviewResult {
  const menuById = new Map(MENU_ITEMS.map((item) => [item.id, item]));
  const mergedQuantities = new Map<string, number>();

  for (const entry of input.items) {
    if (!menuById.has(entry.id)) continue;
    const nextQty = Math.min(50, (mergedQuantities.get(entry.id) ?? 0) + entry.quantity);
    mergedQuantities.set(entry.id, nextQty);
  }

  const lines: OrderPreviewLine[] = [];
  let subtotal = 0;
  let itemCount = 0;

  for (const [id, quantity] of mergedQuantities.entries()) {
    const item = menuById.get(id);
    if (!item) continue;
    const lineTotal = Number((item.price * quantity).toFixed(2));
    subtotal += lineTotal;
    itemCount += quantity;
    lines.push({
      id: item.id,
      name: item[input.lang].name,
      unitPrice: item.price,
      quantity,
      lineTotal,
    });
  }

  subtotal = Number(subtotal.toFixed(2));
  const requiresDelivery = input.service === 'delivery' || input.service === 'nocontact';
  const freeDeliveryQualified = subtotal >= FREE_DELIVERY_THRESHOLD_JOD;
  const remainingForFreeDelivery = Number(Math.max(0, FREE_DELIVERY_THRESHOLD_JOD - subtotal).toFixed(2));
  const deliveryFeeEstimate =
    requiresDelivery && lines.length > 0 && !freeDeliveryQualified ? STANDARD_DELIVERY_FEE_JOD : 0;
  const totalEstimate = Number((subtotal + deliveryFeeEstimate).toFixed(2));

  const basePreview: Omit<OrderPreviewResult, 'whatsappUrl'> = {
    service: input.service,
    lang: input.lang,
    lines,
    itemCount,
    subtotal,
    freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD_JOD,
    freeDeliveryQualified,
    remainingForFreeDelivery,
    deliveryFeeEstimate,
    totalEstimate,
  };

  return {
    ...basePreview,
    whatsappUrl: buildWhatsAppOrderUrl(basePreview),
  };
}

export function maskPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length <= 4) return '****';
  return `${'*'.repeat(Math.max(0, digits.length - 4))}${digits.slice(-4)}`;
}
