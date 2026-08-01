import type { Language } from '../types';

/** UI string dictionary. Dish/category copy lives in the menu data itself. */
export const translations = {
  fr: {
    'nav.menu': 'Menu',
    'nav.about': 'À propos',
    'nav.hours': 'Horaires',
    'nav.contact': 'Contact',
    'nav.viewMenu': 'Voir le menu',

    'hero.eyebrow': 'Restaurant · Tunisie',
    'hero.discover': 'Découvrir le menu',
    'hero.reserve': 'Nous contacter',
    'hero.scroll': 'Défiler',

    'search.placeholder': 'Rechercher un plat…',
    'search.noResults': 'Aucun plat ne correspond à votre recherche.',
    'search.clear': 'Effacer',
    'search.resultsFor': 'Résultats pour',

    'filter.all': 'Tout',
    'filter.popular': 'Populaire',
    'filter.new': 'Nouveau',
    'filter.chef': 'Choix du chef',
    'filter.vegetarian': 'Végétarien',
    'filter.favorites': 'Mes favoris',
    'filter.title': 'Filtres',

    'badge.popular': 'Populaire',
    'badge.new': 'Nouveau',
    'badge.chef': 'Choix du chef',
    'badge.vegetarian': 'Végétarien',

    'dish.unavailable': 'Indisponible',
    'dish.spicy': 'Épicé',
    'dish.allergens': 'Allergènes',
    'dish.ingredients': 'Ingrédients',
    'dish.prepTime': 'Préparation',
    'dish.calories': 'Calories',
    'dish.minutes': 'min',
    'dish.details': 'Détails',
    'dish.addFavorite': 'Ajouter aux favoris',
    'dish.removeFavorite': 'Retirer des favoris',
    'dish.viewImage': 'Voir la photo',

    'about.eyebrow': 'Notre maison',
    'about.title': 'L’art de la table tunisienne',
    'about.body':
      'Chez Dar El Benna, chaque plat célèbre la générosité de la cuisine tunisienne, revisitée avec soin. Des sandwichs signature aux mazzas royales à partager, nous marions produits frais, saveurs méditerranéennes et savoir-faire maison pour une expérience chaleureuse et raffinée.',
    'about.stat.dishes': 'Plats au menu',
    'about.stat.signature': 'Recettes signature',
    'about.stat.since': 'Saveurs authentiques',

    'chef.eyebrow': 'La sélection du chef',
    'chef.title': 'Recommandations',
    'chef.subtitle': 'Les incontournables choisis par notre chef.',

    'hours.eyebrow': 'Nous rendre visite',
    'hours.title': 'Horaires d’ouverture',
    'hours.today': "Aujourd’hui",
    'hours.openNow': 'Ouvert maintenant',
    'hours.closedNow': 'Fermé',

    'contact.eyebrow': 'Réservations & commandes',
    'contact.title': 'Nous trouver',
    'contact.call': 'Appeler',
    'contact.whatsapp': 'Commander sur WhatsApp',
    'contact.directions': 'Itinéraire',
    'contact.instagram': 'Instagram',
    'contact.whatsappMessage': 'Bonjour Dar El Benna, je souhaite passer une commande.',

    'footer.rights': 'Tous droits réservés.',
    'footer.madeBy': 'Conçu par',
    'footer.menu': 'Menu',
    'footer.follow': 'Suivez-nous',

    'action.backToTop': 'Haut de page',
    'action.share': 'Partager',
    'action.copyLink': 'Copier le lien',
    'action.linkCopied': 'Lien copié !',
    'action.qr': 'Code QR',
    'action.close': 'Fermer',
    'action.theme': 'Thème',
    'action.language': 'Langue',

    'qr.title': 'Menu Dar El Benna',
    'qr.subtitle': 'Scannez pour ouvrir le menu sur votre téléphone.',

    'loading': 'Préparation du menu…',
  },

  ar: {
    'nav.menu': 'القائمة',
    'nav.about': 'من نحن',
    'nav.hours': 'الأوقات',
    'nav.contact': 'اتصل بنا',
    'nav.viewMenu': 'عرض القائمة',

    'hero.eyebrow': 'مطعم · تونس',
    'hero.discover': 'اكتشف القائمة',
    'hero.reserve': 'اتصل بنا',
    'hero.scroll': 'مرّر',

    'search.placeholder': 'ابحث عن طبق…',
    'search.noResults': 'لا يوجد طبق يطابق بحثك.',
    'search.clear': 'مسح',
    'search.resultsFor': 'نتائج البحث عن',

    'filter.all': 'الكل',
    'filter.popular': 'الأكثر طلباً',
    'filter.new': 'جديد',
    'filter.chef': 'اختيار الشيف',
    'filter.vegetarian': 'نباتي',
    'filter.favorites': 'مفضّلاتي',
    'filter.title': 'تصفية',

    'badge.popular': 'الأكثر طلباً',
    'badge.new': 'جديد',
    'badge.chef': 'اختيار الشيف',
    'badge.vegetarian': 'نباتي',

    'dish.unavailable': 'غير متوفر',
    'dish.spicy': 'حار',
    'dish.allergens': 'مسببات الحساسية',
    'dish.ingredients': 'المكوّنات',
    'dish.prepTime': 'التحضير',
    'dish.calories': 'سعرات حرارية',
    'dish.minutes': 'دقيقة',
    'dish.details': 'التفاصيل',
    'dish.addFavorite': 'أضف إلى المفضّلة',
    'dish.removeFavorite': 'إزالة من المفضّلة',
    'dish.viewImage': 'عرض الصورة',

    'about.eyebrow': 'بيتنا',
    'about.title': 'فنّ المائدة التونسية',
    'about.body':
      'في دار البنّة، كل طبق يحتفي بكرم المطبخ التونسي بلمسة عصرية راقية. من السندويتشات المميّزة إلى المازّات الملكية للمشاركة، نجمع بين المكوّنات الطازجة والنكهات المتوسطية وخبرة البيت لتجربة دافئة وراقية.',
    'about.stat.dishes': 'طبق في القائمة',
    'about.stat.signature': 'وصفات مميّزة',
    'about.stat.since': 'نكهات أصيلة',

    'chef.eyebrow': 'اختيار الشيف',
    'chef.title': 'توصيات',
    'chef.subtitle': 'أطباق لا تُفوّت اختارها الشيف.',

    'hours.eyebrow': 'زورونا',
    'hours.title': 'أوقات العمل',
    'hours.today': 'اليوم',
    'hours.openNow': 'مفتوح الآن',
    'hours.closedNow': 'مغلق',

    'contact.eyebrow': 'الحجوزات والطلبات',
    'contact.title': 'موقعنا',
    'contact.call': 'اتصال',
    'contact.whatsapp': 'اطلب عبر واتساب',
    'contact.directions': 'الاتجاهات',
    'contact.instagram': 'إنستغرام',
    'contact.whatsappMessage': 'مرحباً دار البنّة، أودّ تقديم طلب.',

    'footer.rights': 'جميع الحقوق محفوظة.',
    'footer.madeBy': 'تصميم',
    'footer.menu': 'القائمة',
    'footer.follow': 'تابعونا',

    'action.backToTop': 'إلى الأعلى',
    'action.share': 'مشاركة',
    'action.copyLink': 'نسخ الرابط',
    'action.linkCopied': 'تم نسخ الرابط!',
    'action.qr': 'رمز QR',
    'action.close': 'إغلاق',
    'action.theme': 'المظهر',
    'action.language': 'اللغة',

    'qr.title': 'قائمة دار البنّة',
    'qr.subtitle': 'امسح الرمز لفتح القائمة على هاتفك.',

    'loading': 'جارٍ تحضير القائمة…',
  },

  en: {
    'nav.menu': 'Menu',
    'nav.about': 'About',
    'nav.hours': 'Hours',
    'nav.contact': 'Contact',
    'nav.viewMenu': 'View menu',

    'hero.eyebrow': 'Restaurant · Tunisia',
    'hero.discover': 'Discover the menu',
    'hero.reserve': 'Contact us',
    'hero.scroll': 'Scroll',

    'search.placeholder': 'Search for a dish…',
    'search.noResults': 'No dish matches your search.',
    'search.clear': 'Clear',
    'search.resultsFor': 'Results for',

    'filter.all': 'All',
    'filter.popular': 'Popular',
    'filter.new': 'New',
    'filter.chef': "Chef's choice",
    'filter.vegetarian': 'Vegetarian',
    'filter.favorites': 'My favorites',
    'filter.title': 'Filters',

    'badge.popular': 'Popular',
    'badge.new': 'New',
    'badge.chef': "Chef's choice",
    'badge.vegetarian': 'Vegetarian',

    'dish.unavailable': 'Unavailable',
    'dish.spicy': 'Spicy',
    'dish.allergens': 'Allergens',
    'dish.ingredients': 'Ingredients',
    'dish.prepTime': 'Prep time',
    'dish.calories': 'Calories',
    'dish.minutes': 'min',
    'dish.details': 'Details',
    'dish.addFavorite': 'Add to favorites',
    'dish.removeFavorite': 'Remove from favorites',
    'dish.viewImage': 'View photo',

    'about.eyebrow': 'Our house',
    'about.title': 'The art of the Tunisian table',
    'about.body':
      'At Dar El Benna, every dish celebrates the generosity of Tunisian cuisine, carefully reimagined. From signature sandwiches to royal mazzas to share, we blend fresh produce, Mediterranean flavours and house craft for a warm, refined experience.',
    'about.stat.dishes': 'Dishes on the menu',
    'about.stat.signature': 'Signature recipes',
    'about.stat.since': 'Authentic flavours',

    'chef.eyebrow': "The chef's selection",
    'chef.title': 'Recommendations',
    'chef.subtitle': 'The must-tries hand-picked by our chef.',

    'hours.eyebrow': 'Visit us',
    'hours.title': 'Opening hours',
    'hours.today': 'Today',
    'hours.openNow': 'Open now',
    'hours.closedNow': 'Closed',

    'contact.eyebrow': 'Reservations & orders',
    'contact.title': 'Find us',
    'contact.call': 'Call',
    'contact.whatsapp': 'Order on WhatsApp',
    'contact.directions': 'Directions',
    'contact.instagram': 'Instagram',
    'contact.whatsappMessage': 'Hello Dar El Benna, I would like to place an order.',

    'footer.rights': 'All rights reserved.',
    'footer.madeBy': 'Designed by',
    'footer.menu': 'Menu',
    'footer.follow': 'Follow us',

    'action.backToTop': 'Back to top',
    'action.share': 'Share',
    'action.copyLink': 'Copy link',
    'action.linkCopied': 'Link copied!',
    'action.qr': 'QR code',
    'action.close': 'Close',
    'action.theme': 'Theme',
    'action.language': 'Language',

    'qr.title': 'Dar El Benna Menu',
    'qr.subtitle': 'Scan to open the menu on your phone.',

    'loading': 'Preparing the menu…',
  },
} as const;

export type TranslationKey = keyof (typeof translations)['fr'];

export const isRTL = (lang: Language): boolean => lang === 'ar';
