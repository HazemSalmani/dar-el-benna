import type { MenuCategory } from '../types';

/**
 * Full Dar El Benna menu.
 * Content is preserved 1:1 from the original site; metadata (badges, spice,
 * allergens, descriptions, Arabic labels) has been curated to enrich the
 * premium experience. Prices are in TND and rendered as `X.XXX DT`.
 */
export const menuData: MenuCategory[] = [
  {
    id: 'sandwichs',
    label: { fr: 'Sandwichs', ar: 'سندويتشات', en: 'Sandwiches' },
    title: { fr: 'Nos Sandwichs', ar: 'سندويتشاتنا', en: 'Our Sandwiches' },
    eyebrow: { fr: 'Signature Dar El Benna', ar: 'توقيع دار البنّة', en: 'Dar El Benna Signature' },
    icon: 'Sandwich',
    groups: [
      {
        id: 'pain-special',
        title: { fr: 'Pain Spécial Dar El Benna', ar: 'خبز دار البنّة الخاص', en: 'Dar El Benna Special Bread' },
        dishes: [
          { id: 's-kafteji', name: { fr: 'Kafteji', ar: 'كفتاجي' }, price: 6.0, spice: 1, badges: ['vegetarian'], allergens: ['egg', 'gluten'] },
          { id: 's-thon', name: { fr: 'Thon', ar: 'تن', en: 'Tuna' }, price: 6.9, badges: ['popular'], allergens: ['fish', 'gluten', 'egg'] },
          { id: 's-escalope-grillee', name: { fr: 'Escalope Grillée', en: 'Grilled Escalope' }, price: 8.5, allergens: ['gluten'] },
          { id: 's-escalope-panee', name: { fr: 'Escalope Panée', en: 'Breaded Escalope' }, price: 9.9, allergens: ['gluten', 'egg'] },
          { id: 's-cordon-bleu', name: { fr: 'Cordon Bleu' }, price: 10.0, allergens: ['gluten', 'dairy'] },
          { id: 's-chich-taouk', name: { fr: 'Chich Taouk', ar: 'شيش طاووق' }, price: 10.0, badges: ['popular'], allergens: ['gluten'] },
          { id: 's-viande-hachee', name: { fr: 'Signature Viande Hachée', en: 'Signature Minced Beef' }, price: 12.0, badges: ['chef'], allergens: ['gluten'] },
          { id: 's-rumsteck', name: { fr: 'Signature Rumsteck', en: 'Signature Rump Steak' }, price: 13.9, badges: ['chef'], allergens: ['gluten'] },
          { id: 's-crispy', name: { fr: 'Crispy Chicken' }, price: 10.9, badges: ['new'], spice: 1, allergens: ['gluten'] },
        ],
      },
      {
        id: 'pain-ciabatta',
        title: { fr: 'Pain Ciabatta', ar: 'خبز تشاباتا', en: 'Ciabatta Bread' },
        dishes: [
          { id: 'c-kafteji', name: { fr: 'Kafteji', ar: 'كفتاجي' }, price: 6.0, spice: 1, badges: ['vegetarian'], allergens: ['egg', 'gluten'] },
          { id: 'c-thon', name: { fr: 'Thon', ar: 'تن', en: 'Tuna' }, price: 6.9, allergens: ['fish', 'gluten', 'egg'] },
          { id: 'c-escalope-grillee', name: { fr: 'Escalope Grillée', en: 'Grilled Escalope' }, price: 8.5, allergens: ['gluten'] },
          { id: 'c-escalope-panee', name: { fr: 'Escalope Panée', en: 'Breaded Escalope' }, price: 9.9, allergens: ['gluten', 'egg'] },
          { id: 'c-cordon-bleu', name: { fr: 'Cordon Bleu' }, price: 10.0, allergens: ['gluten', 'dairy'] },
          { id: 'c-chich-taouk', name: { fr: 'Chich Taouk', ar: 'شيش طاووق' }, price: 10.0, allergens: ['gluten'] },
          { id: 'c-kebab', name: { fr: 'Ciabatta Kebab' }, price: 12.0, badges: ['popular'], allergens: ['gluten'] },
          { id: 'c-crispy', name: { fr: 'Crispy Chicken' }, price: 10.9, badges: ['new'], spice: 1, allergens: ['gluten'] },
        ],
      },
    ],
  },
  {
    id: 'pastas',
    label: { fr: 'Pâtes', ar: 'باستا', en: 'Pasta' },
    title: { fr: 'Pastas', ar: 'الباستا', en: 'Pasta' },
    eyebrow: { fr: 'Cuisine italienne', ar: 'مطبخ إيطالي', en: 'Italian Kitchen' },
    icon: 'Wheat',
    groups: [
      {
        id: 'sauce-rouge',
        title: { fr: 'Sauce Rouge', ar: 'صلصة حمراء', en: 'Red Sauce' },
        dishes: [
          { id: 'p-bolognaise', name: { fr: 'Bolognaise' }, price: 19.0, badges: ['popular'], allergens: ['gluten'], description: { fr: 'Sauce tomate mijotée, viande hachée et parmesan.', en: 'Slow-simmered tomato sauce, minced beef and parmesan.' } },
          { id: 'p-boulette', name: { fr: 'Boulette de Viande', en: 'Meatballs' }, price: 26.0, allergens: ['gluten'] },
          { id: 'p-fruits-mer-rouge', name: { fr: 'Fruits de Mer', en: 'Seafood' }, price: 27.0, allergens: ['gluten', 'shellfish', 'fish'] },
        ],
      },
      {
        id: 'sauce-blanche',
        title: { fr: 'Sauce Blanche', ar: 'صلصة بيضاء', en: 'White Sauce' },
        dishes: [
          { id: 'p-carbonara', name: { fr: 'Carbonara Poulet', en: 'Chicken Carbonara' }, price: 22.0, badges: ['popular'], allergens: ['gluten', 'dairy', 'egg'] },
          { id: 'p-pesto-poulet', name: { fr: 'Pesto Poulet', en: 'Chicken Pesto' }, price: 24.0, allergens: ['gluten', 'dairy', 'nuts'] },
          { id: 'p-pesto-mer', name: { fr: 'Pesto Fruits de Mer', en: 'Seafood Pesto' }, price: 29.0, badges: ['chef'], allergens: ['gluten', 'dairy', 'shellfish', 'nuts'] },
          { id: 'p-carbonara-croustillant', name: { fr: 'Carbonara Poulet Croustillant', en: 'Crispy Chicken Carbonara' }, price: 28.0, badges: ['new'], allergens: ['gluten', 'dairy', 'egg'] },
        ],
      },
      {
        id: 'sauce-pesto',
        title: { fr: 'Sauce Pesto', ar: 'صلصة بيستو', en: 'Pesto Sauce' },
        dishes: [
          { id: 'p-pesto-creme', name: { fr: 'Poulet à la crème, pesto, parmesan', en: 'Creamy chicken, pesto, parmesan' }, price: 26.0, allergens: ['gluten', 'dairy', 'nuts'] },
          { id: 'p-crevettes-pesto', name: { fr: 'Crevettes Pesto', en: 'Prawn Pesto' }, price: 29.0, badges: ['chef'], allergens: ['gluten', 'dairy', 'shellfish', 'nuts'] },
          { id: 'p-fruits-secs', name: { fr: 'Fruits secs, viande hachée, basilic', en: 'Nuts, minced beef, basil' }, price: 28.0, allergens: ['gluten', 'nuts'] },
          { id: 'p-fromage-mixte', name: { fr: 'Fromage Mixte', en: 'Mixed Cheese' }, price: 32.0, badges: ['vegetarian'], allergens: ['gluten', 'dairy'] },
        ],
      },
      {
        id: 'oijas',
        title: { fr: 'Ojjas', ar: 'عجّة', en: 'Ojja' },
        eyebrow: { fr: 'À la poêle', en: 'Skillet' },
        dishes: [
          { id: 'o-escalope', name: { fr: 'Ojja Escalope', ar: 'عجّة اسكالوب' }, price: 13.9, spice: 2, allergens: ['egg'] },
          { id: 'o-merguez', name: { fr: 'Ojja Merguez', ar: 'عجّة مرقاز' }, price: 14.0, spice: 2, allergens: ['egg'] },
          { id: 'o-mixte', name: { fr: 'Ojja Mixte', ar: 'عجّة مشكّلة' }, price: 22.0, spice: 2, allergens: ['egg'] },
          { id: 'o-fruits-mer', name: { fr: 'Ojja Fruits de Mer', ar: 'عجّة فواكه البحر' }, price: 25.0, spice: 2, allergens: ['egg', 'shellfish', 'fish'] },
        ],
      },
    ],
  },
  {
    id: 'entrees',
    label: { fr: 'Entrées', ar: 'مقبّلات', en: 'Starters' },
    title: { fr: 'Entrées & Salades', ar: 'المقبّلات والسلطات', en: 'Starters & Salads' },
    eyebrow: { fr: 'Pour commencer', ar: 'للبداية', en: 'To Begin' },
    icon: 'Salad',
    groups: [
      {
        id: 'brik-soupe',
        title: { fr: 'Brik & Soupe', ar: 'بريك وشربة', en: 'Brik & Soup' },
        dishes: [
          { id: 'e-brik-thon', name: { fr: 'Brik au Thon', ar: 'بريك بالتن' }, price: 4.5, badges: ['popular'], allergens: ['gluten', 'egg', 'fish'] },
          { id: 'e-brik-crevettes', name: { fr: 'Brik aux Crevettes', ar: 'بريك بالقمرون' }, price: 6.0, allergens: ['gluten', 'egg', 'shellfish'] },
          { id: 'e-soupe', name: { fr: 'Soupe', ar: 'شربة', en: 'Soup' }, price: 5.0, spice: 1 },
        ],
      },
      {
        id: 'salades',
        title: { fr: 'Salades', ar: 'سلطات', en: 'Salads' },
        dishes: [
          { id: 'e-salade-verte', name: { fr: 'Salade Verte', en: 'Green Salad' }, price: 8.5, badges: ['vegetarian'] },
          { id: 'e-salade-mechouia', name: { fr: 'Salade Mechouia', ar: 'سلطة مشوية' }, price: 15.0, badges: ['popular', 'vegetarian'], spice: 1 },
          { id: 'e-salade-cesar', name: { fr: 'Salade César', en: 'Caesar Salad' }, price: 20.0, allergens: ['dairy', 'gluten', 'egg'] },
          { id: 'e-salade-mer', name: { fr: 'Salade Mer', en: 'Seafood Salad' }, price: 22.0, allergens: ['shellfish', 'fish'] },
          { id: 'e-crevettes-maison', name: { fr: 'Crevettes spéciale sauce maison', en: 'Prawns, house sauce' }, price: 22.0, badges: ['chef'], allergens: ['shellfish'] },
        ],
      },
    ],
  },
  {
    id: 'plats',
    label: { fr: 'Plats', ar: 'أطباق', en: 'Mains' },
    title: { fr: 'Nos Plats', ar: 'أطباقنا', en: 'Main Dishes' },
    eyebrow: { fr: 'La table de Dar El Benna', ar: 'مائدة دار البنّة', en: 'The Dar El Benna Table' },
    icon: 'UtensilsCrossed',
    groups: [
      {
        id: 'classiques',
        title: { fr: 'Classiques', ar: 'كلاسيك', en: 'Classics' },
        dishes: [
          { id: 'd-escalope-panee', name: { fr: 'Escalope Panée', en: 'Breaded Escalope' }, price: 16.0, badges: ['popular'], allergens: ['gluten', 'egg'] },
          { id: 'd-escalope-grillee', name: { fr: 'Escalope Grillée', en: 'Grilled Escalope' }, price: 17.0 },
          { id: 'd-cordon-bleu', name: { fr: 'Cordon Bleu' }, price: 18.0, allergens: ['gluten', 'dairy'] },
          { id: 'd-escalope-champignon', name: { fr: 'Escalope Sauce Champignon', en: 'Escalope, mushroom sauce' }, price: 20.0, allergens: ['dairy'] },
          { id: 'd-escalope-roquefort', name: { fr: 'Escalope Sauce Roquefort', en: 'Escalope, roquefort sauce' }, price: 24.0, allergens: ['dairy'] },
          { id: 'd-poulet-champignon', name: { fr: 'Poulet Sauce Champignon', en: 'Chicken, mushroom sauce' }, price: 26.0, allergens: ['dairy'] },
        ],
      },
      {
        id: 'grillades',
        title: { fr: 'Grillades & Poissons', ar: 'مشويات وأسماك', en: 'Grills & Fish' },
        dishes: [
          { id: 'd-viande-hachee', name: { fr: 'Plat Viande Hachée', en: 'Minced Beef Plate' }, price: 16.0 },
          { id: 'd-chich-taouk', name: { fr: 'Plat Chich Taouk', ar: 'شيش طاووق' }, price: 19.0, badges: ['popular'] },
          { id: 'd-kafteji', name: { fr: 'Plat Kafteji', ar: 'كفتاجي' }, price: 22.0, spice: 1, badges: ['vegetarian'], allergens: ['egg'] },
          { id: 'd-rumsteck', name: { fr: 'Rumsteck Grillé', en: 'Grilled Rump Steak' }, price: 26.0, badges: ['chef'] },
          { id: 'd-daurade', name: { fr: 'Daurade Grillée', en: 'Grilled Sea Bream' }, price: 26.0, badges: ['chef'], allergens: ['fish'] },
          { id: 'd-daurade-riz', name: { fr: 'Daurade Grillée avec riz', en: 'Grilled Sea Bream with rice' }, price: 22.0, allergens: ['fish'] },
        ],
      },
    ],
  },
  {
    id: 'tunisienne',
    label: { fr: 'Tunisien', ar: 'تونسي', en: 'Tunisian' },
    title: { fr: 'Spécialités Tunisiennes', ar: 'الاختصاصات التونسية', en: 'Tunisian Specialties' },
    eyebrow: { fr: 'Saveurs locales', ar: 'نكهات محلية', en: 'Local Flavours' },
    icon: 'Flame',
    groups: [
      {
        id: 'traditionnel',
        title: { fr: 'Traditionnel', ar: 'تقليدي', en: 'Traditional' },
        dishes: [
          { id: 't-kamounia', name: { fr: 'Kamounia', ar: 'كمونية' }, price: 7.5, spice: 1 },
          { id: 't-kleya', name: { fr: 'Kleya', ar: 'قلية' }, price: 5.5, spice: 1 },
          { id: 't-mechouia', name: { fr: 'Salade Mechouia', ar: 'سلطة مشوية' }, price: 5.5, badges: ['vegetarian'], spice: 1 },
          { id: 't-tunisienne', name: { fr: 'Salade Tunisienne', ar: 'سلطة تونسية' }, price: 5.5, badges: ['vegetarian'] },
        ],
      },
      {
        id: 'plats-tunisiens',
        title: { fr: 'Plats Tunisiens', ar: 'أطباق تونسية', en: 'Tunisian Plates' },
        dishes: [
          { id: 't-ojja', name: { fr: 'Ojja', ar: 'عجّة' }, price: 19.0, spice: 2, allergens: ['egg'] },
          { id: 't-tajine', name: { fr: 'Tajine', ar: 'طاجين' }, price: 21.0, allergens: ['egg', 'dairy'] },
          { id: 't-jelbena-kefta', name: { fr: 'Jelbena Kefta', ar: 'جلبانة كفتة' }, price: 24.0, spice: 1, badges: ['chef'] },
          { id: 't-jelbena', name: { fr: 'Jelbena', ar: 'جلبانة' }, price: 20.0, spice: 1 },
        ],
      },
      {
        id: 'nwasser',
        title: { fr: 'Nwasser', ar: 'نواصر', en: 'Nwasser' },
        dishes: [
          { id: 't-nwasser-poulet', name: { fr: 'Nwasser Poulet', ar: 'نواصر دجاج' }, price: 20.0, allergens: ['gluten'] },
          { id: 't-nwasser-agneau', name: { fr: 'Nwasser Agneau', ar: 'نواصر علّوش' }, price: 25.0, badges: ['chef'], allergens: ['gluten'] },
          { id: 't-ras-allouche', name: { fr: '½ Ras Allouche', ar: 'نصف راس علّوش' }, price: 0, priceNote: { fr: 'Prix du marché', ar: 'حسب السوق', en: 'Market price' } },
        ],
      },
    ],
  },
  {
    id: 'mazzas',
    label: { fr: 'Mazzas', ar: 'مازّات', en: 'Sharing' },
    title: { fr: 'Les Mazzas', ar: 'المازّات', en: 'The Mazzas' },
    eyebrow: { fr: 'À partager', ar: 'للمشاركة', en: 'To Share' },
    icon: 'Grape',
    groups: [
      {
        id: 'mazzas-group',
        dishes: [
          {
            id: 'm-2p',
            name: { fr: 'Mazza 2 Personnes', ar: 'مازّة لشخصين', en: 'Mazza for Two' },
            price: 49.0,
            badges: ['popular'],
            description: { fr: 'Kefta, brochette, merguez, crevettes, salade mechouia, riz tunisien, frites.', en: 'Kefta, skewer, merguez, prawns, mechouia salad, Tunisian rice, fries.', ar: 'كفتة، بروشات، مرقاز، قمرون، سلطة مشوية، رز تونسي، بطاطا مقلية.' },
            allergens: ['shellfish', 'gluten'],
            spice: 1,
          },
          {
            id: 'm-royale',
            name: { fr: 'Mazza Royale', ar: 'مازّة رويال', en: 'Royal Mazza' },
            price: 79.0,
            badges: ['chef'],
            description: { fr: 'Kebab viande, chich taouk, merguez, côtelettes, salade mechouia, riz tunisien, frites.', en: 'Beef kebab, chich taouk, merguez, cutlets, mechouia salad, Tunisian rice, fries.', ar: 'كباب لحم، شيش طاووق، مرقاز، كستلاتة، سلطة مشوية، رز تونسي، بطاطا.' },
            allergens: ['gluten'],
            spice: 1,
          },
          {
            id: 'm-mer',
            name: { fr: 'Mazza Royal Fruits de Mer', ar: 'مازّة رويال فواكه البحر', en: 'Royal Seafood Mazza' },
            price: 99.0,
            badges: ['chef'],
            description: { fr: 'Fruits de mer, crevettes panées, poisson, calamars, salade mechouia et garniture.', en: 'Seafood, breaded prawns, fish, calamari, mechouia salad and sides.', ar: 'فواكه البحر، قمرون مقلي، سمك، كلمار، سلطة مشوية والإضافات.' },
            allergens: ['shellfish', 'fish', 'gluten'],
          },
        ],
      },
    ],
  },
  {
    id: 'enfant',
    label: { fr: 'Enfant', ar: 'أطفال', en: 'Kids' },
    title: { fr: 'Menu Enfant', ar: 'قائمة الأطفال', en: 'Kids Menu' },
    eyebrow: { fr: 'Pour les petits', ar: 'للصغار', en: 'For the Little Ones' },
    icon: 'IceCreamCone',
    groups: [
      {
        id: 'enfant-group',
        dishes: [
          { id: 'k-pizza', name: { fr: 'Mini Pizza', en: 'Mini Pizza' }, price: 15.0, badges: ['vegetarian'], allergens: ['gluten', 'dairy'] },
          { id: 'k-menu', name: { fr: 'Menu Enfant', en: 'Kids Menu' }, price: 15.0, description: { fr: 'Un plat, une garniture et une boisson pour les plus jeunes.', en: 'A main, a side and a drink for the youngest guests.' } },
        ],
      },
    ],
  },
  {
    id: 'boissons',
    label: { fr: 'Boissons', ar: 'مشروبات', en: 'Drinks' },
    title: { fr: 'Boissons', ar: 'المشروبات', en: 'Drinks' },
    eyebrow: { fr: 'Fraîcheur', ar: 'انتعاش', en: 'Refreshments' },
    icon: 'CupSoda',
    groups: [
      {
        id: 'boissons-group',
        dishes: [
          { id: 'b-eau', name: { fr: 'Eau en verre (1 L)', ar: 'ماء (1 لتر)', en: 'Water (1 L)' }, price: 3.0, badges: ['vegetarian'] },
          { id: 'b-soda', name: { fr: 'Soda', ar: 'مشروب غازي', en: 'Soda' }, price: 2.5, badges: ['vegetarian'] },
        ],
      },
    ],
  },
  {
    id: 'extras',
    label: { fr: 'Suppléments', ar: 'إضافات', en: 'Extras' },
    title: { fr: 'Suppléments', ar: 'الإضافات', en: 'Extras' },
    eyebrow: { fr: 'Composez votre assiette', ar: 'أضف لطبقك', en: 'Build Your Plate' },
    icon: 'Plus',
    groups: [
      {
        id: 'extras-group',
        dishes: [
          { id: 'x-frites', name: { fr: 'Frites', ar: 'بطاطا مقلية', en: 'Fries' }, price: 3.0, badges: ['vegetarian'] },
          { id: 'x-escalope', name: { fr: 'Escalope', en: 'Escalope' }, price: 4.5 },
          { id: 'x-kebab', name: { fr: 'Kebab Viande', en: 'Beef Kebab' }, price: 6.5 },
          { id: 'x-merguez', name: { fr: 'Merguez', ar: 'مرقاز' }, price: 6.0, spice: 2 },
          { id: 'x-kefta', name: { fr: 'Kefta', ar: 'كفتة' }, price: 7.5, spice: 1 },
          { id: 'x-oeuf', name: { fr: 'Œuf', ar: 'بيضة', en: 'Egg' }, price: 4.0, badges: ['vegetarian'], allergens: ['egg'] },
          { id: 'x-gruyere', name: { fr: 'Gruyère', en: 'Gruyère' }, price: 4.0, badges: ['vegetarian'], allergens: ['dairy'] },
          { id: 'x-chich', name: { fr: 'Chich Taouk', ar: 'شيش طاووق' }, price: 4.0 },
          { id: 'x-cordon', name: { fr: 'Cordon Bleu' }, price: 5.0, allergens: ['gluten', 'dairy'] },
          { id: 'x-fromage', name: { fr: 'Fromage Slice', en: 'Cheese Slice' }, price: 2.0, badges: ['vegetarian'], allergens: ['dairy'] },
        ],
      },
    ],
  },
];

/** Flattened list of every dish, tagged with its category for search/filter. */
export interface FlatDish {
  categoryId: string;
  groupId: string;
  dish: import('../types').Dish;
}

export const allDishes: FlatDish[] = menuData.flatMap((category) =>
  category.groups.flatMap((group) =>
    group.dishes.map((dish) => ({ categoryId: category.id, groupId: group.id, dish })),
  ),
);
