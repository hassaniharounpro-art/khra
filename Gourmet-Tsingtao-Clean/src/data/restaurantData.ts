export interface Review {
  id: number;
  text: string;
  lang: 'fr' | 'en' | 'es';
  author?: string;
}

export interface MenuItem {
  id: string;
  number?: string;
  nameZh?: string;
  nameFr: string;
  nameEn: string;
  price: string;
  badge?: string;
}

export interface MenuCategory {
  id: string;
  titleFr: string;
  titleEn: string;
  items: MenuItem[];
}

export const RESTAURANT_INFO = {
  name: "Gourmet Tsingtao",
  nameZh: "巷子深",
  taglineZh: "青岛料理",
  legalName: "AU DÉLICE CHEZ JIN, SARL",
  rcs: "RCS Paris 807 600 556",
  address: "77 Rue Dunois, 75013 Paris, France",
  phone: "+33 1 80 06 10 06",
  phoneFormatted: "01 80 06 10 06",
  metro: "Nationale (M6) · Bus 27 · Chevaleret",
  googleMapsUrl: "https://maps.google.com/?q=77+Rue+Dunois+75013+Paris+France",
  googleReviewUrl: "https://www.google.com/maps/place/Gourmet+Tsingtao/@48.832961,2.366712,17z/data=!4m8!3m7!1s0x47e671888f351fd1:0xc0c5f69bd0ba55e3!8m2!3d48.832961!4d2.366712!9m1!1b1!16s%2Fg%2F11b8b6v76p",
  hours: {
    fr: [
      { days: "Lundi", time: "18:00 – 23:00" },
      { days: "Mardi – Dimanche", time: "12:00 – 15:00 & 18:00 – 23:00" }
    ],
    en: [
      { days: "Monday", time: "6:00 PM – 11:00 PM" },
      { days: "Tuesday – Sunday", time: "12:00 PM – 3:00 PM & 6:00 PM – 11:00 PM" }
    ]
  }
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'entrees',
    titleFr: 'Entrées',
    titleEn: 'Starters',
    items: [
      { id: 'e1', number: 'A1', nameZh: '云吞汤', nameFr: 'Soupe Wonton aux crevettes du chef', nameEn: 'Wonton soup with chef\'s shrimp', price: '4,00 €' },
      { id: 'e2', number: 'A2', nameZh: '炸春卷', nameFr: 'Nems croustillants faits maison (2 pcs)', nameEn: 'Crispy homemade spring rolls (2 pcs)', price: '3,00 €' },
      { id: 'e3', number: 'B3', nameZh: '椒盐鱿鱼', nameFr: 'Calamars sautés au sel et poivre', nameEn: 'Salt & pepper squid', price: '4,00 €' },
      { id: 'e4', number: '04', nameZh: '锅贴汤', nameFr: 'Soupe claire aux raviolis grillés', nameEn: 'Clear soup with potstickers', price: '4,00 €' },
      { id: 'e5', number: 'RS', nameZh: '椒盐豆腐', nameFr: 'Tofu croustillant sel et poivre', nameEn: 'Crispy salt & pepper tofu', price: '5,00 €' },
      { id: 'e6', number: 'A1', nameZh: '豉油鸡', nameFr: 'Poulet poché à la sauce soja douce', nameEn: 'Soy sauce chicken', price: '4,00 €' },
      { id: 'e7', number: 'B1', nameZh: '蜜汁叉烧', nameFr: 'Porc laqué traditionnel au miel (Char Siu)', nameEn: 'Honey glazed BBQ pork (Char Siu)', price: '7,00 €', badge: 'Popular' },
      { id: 'e8', number: 'C2', nameZh: '咸鱼豆腐', nameFr: 'Tofu braisé au poisson salé', nameEn: 'Braised tofu with salted fish', price: '9,00 €' },
      { id: 'e9', number: '07', nameZh: '支竹羊肉', nameFr: 'Agneau mijoté aux tiges de bambou', nameEn: 'Stewed lamb with bamboo shoots', price: '10,80 €' },
    ]
  },
  {
    id: 'raviolis',
    titleFr: 'Raviolis Fait Maison',
    titleEn: 'Handmade Dumplings',
    items: [
      { id: 'r1', number: 'A1', nameZh: '煎饺/锅贴', nameFr: 'Raviolis grillés à la poêle (Guotie)', nameEn: 'Pan-fried dumplings (Guotie)', price: '11,00 €', badge: 'Incontournable' },
      { id: 'r2', number: 'A2', nameZh: '蒸饺/水饺', nameFr: 'Raviolis faits maison à la vapeur ou à l\'eau', nameEn: 'Handmade steamed or boiled dumplings', price: '11,00 €' },
      { id: 'r3', number: 'B3', nameZh: '椒盐饺子', nameFr: 'Raviolis croustillants sautés sel et poivre', nameEn: 'Crispy salt & pepper dumplings', price: '13,00 €' },
      { id: 'r4', number: 'B4', nameZh: '脆皮炒饺', nameFr: 'Raviolis sautés spécialité croustillante', nameEn: 'Chef\'s special sautéed crispy dumplings', price: '12,00 €', badge: 'Spécialité' },
    ]
  },
  {
    id: 'poisson_viandes',
    titleFr: 'Plats de Poisson & Viandes',
    titleEn: 'Fish & Meat Dishes',
    items: [
      { id: 'p1', number: 'P1', nameZh: '鱼片豆腐 / 脆鱼片辣', nameFr: 'Filet de poisson au tofu & sauce pimentée', nameEn: 'Fish fillet with tofu & spicy sauce', price: '14,00 €' },
      { id: 'p2', number: 'P2', nameZh: '辣味鱼片', nameFr: 'Poisson piquant braisé façon Shandong', nameEn: 'Shandong style spicy fish fillet', price: '14,80 €' },
      { id: 'p3', number: 'P3', nameZh: '脆皮大虾', nameFr: 'Crevettes géantes croustillantes sautées', nameEn: 'Crispy giant sauteed prawns', price: '12,00 €' },
      { id: 'p4', number: 'PA', nameZh: '酱汁大虾', nameFr: 'Crevettes en sauce douce du chef', nameEn: 'Prawns in chef\'s savory sauce', price: '14,00 €' },
      { id: 'p5', number: 'PS', nameZh: '牛肉炒面', nameFr: 'Nouilles sautées au bœuf et légumes', nameEn: 'Beef & vegetable stir-fried noodles', price: '14,00 €' },
      { id: 'p6', number: 'PB', nameZh: '糖醋排骨', nameFr: 'Travers de porc caramélisés sauce aigre-douce', nameEn: 'Sweet & sour caramelized pork ribs', price: '15,50 €', badge: 'Coup de cœur' },
      { id: 'p7', number: 'PT', nameZh: '琉璃烫藕', nameFr: 'Racine de lotus caramélisée sautée', nameEn: 'Caramelized lotus root stir-fry', price: '15,00 €' },
      { id: 'p8', number: 'PS', nameZh: '冰旋茨棬', nameFr: 'Spécialité croustillante au wok', nameEn: 'Crispy wok specialty', price: '14,80 €' },
    ]
  },
  {
    id: 'legumes',
    titleFr: 'Légumes',
    titleEn: 'Vegetables',
    items: [
      { id: 'v1', number: 'JT', nameZh: '炒杂菜', nameFr: 'Poêlée de légumes variés sautés au wok', nameEn: 'Stir-fried seasonal vegetables', price: '4,00 €' },
      { id: 'v2', number: 'JZ', nameZh: '麻婆豆腐', nameFr: 'Mapo Tofu traditionnel au poivre de Sichuan', nameEn: 'Traditional Mapo Tofu', price: '5,60 €', badge: 'Classique' },
      { id: 'v3', number: 'JF', nameZh: '干锅肉碎', nameFr: 'Porc haché sauté en marmite pimentée', nameEn: 'Spicy dry-pot minced pork', price: '6,00 €' },
      { id: 'v4', number: 'JF', nameZh: '牛肉肉碎', nameFr: 'Bœuf haché sauté aux épices', nameEn: 'Sauteed minced beef with spices', price: '4,00 €' },
      { id: 'v5', number: 'JC', nameZh: '翡翠斑脯', nameFr: 'Poisson aux légumes verts à la vapeur', nameEn: 'Steamed fish fillet with green vegetables', price: '4,00 €' },
      { id: 'v6', number: 'JC', nameZh: '翡翠斑汗', nameFr: 'Crevettes sautées aux légumes verts', nameEn: 'Sauteed shrimp with green vegetables', price: '5,00 €' },
      { id: 'v7', number: 'A1', nameZh: '蒜蓉菜心', nameFr: 'Chou chinois sauté à l\'ail frais', nameEn: 'Sauteed Chinese cabbage with fresh garlic', price: '13,00 €' },
      { id: 'v8', number: 'A2', nameZh: '猪脚脆榄榄', nameFr: 'Ragoût traditionnel gourmand aux légumes', nameEn: 'Traditional vegetable & pork stew', price: '15,00 €' },
    ]
  },
  {
    id: 'accompagnements_nouilles',
    titleFr: 'Riz & Nouilles',
    titleEn: 'Rice & Noodles',
    items: [
      { id: 'n1', number: 'AT', nameZh: '白饭', nameFr: 'Riz blanc parfumél', nameEn: 'Steamed white jasmine rice', price: '1,90 €' },
      { id: 'n2', number: 'A?', nameZh: '豆腐肉丝', nameFr: 'Porc effiloché sauté au tofu', nameEn: 'Shredded pork with sauteed tofu', price: '5,00 €' },
      { id: 'n3', number: 'AT', nameZh: '什锦炒饭', nameFr: 'Riz sauté maison façon cantonais', nameEn: 'Cantonese fried rice', price: '5,00 €' },
      { id: 'n4', number: 'A7', nameZh: '脆皮猪耳朵', nameFr: 'Oreilles de porc croustillantes marinées', nameEn: 'Marinated crispy pig ears', price: '7,50 €' },
      { id: 'n5', number: 'AT', nameZh: '尖椒抹抹', nameFr: 'Piments verts sautés à l\'ail', nameEn: 'Sautéed green chili with garlic', price: '4,00 €' },
      { id: 'n6', number: 'A1', nameZh: '炒面', nameFr: 'Nouilles sautées maison aux légumes', nameEn: 'House fried noodles', price: '15,00 €' },
      { id: 'n7', number: 'B2', nameZh: '炒河粉', nameFr: 'Nouilles de riz (He Fen) sautées au bœuf', nameEn: 'Beef Ho Fun rice noodles', price: '15,00 €', badge: 'Populaire' },
      { id: 'n8', number: '03', nameZh: '辣排多壳板', nameFr: 'Nouilles sautées aux travers de porc pimentés', nameEn: 'Spicy rib stir-fried noodles', price: '15,00 €' },
      { id: 'n9', number: '04', nameZh: '酸辣菠菜面', nameFr: 'Nouilles aux épinards sauce aigre-douce', nameEn: 'Spinach noodles with sweet & sour sauce', price: '15,00 €' },
    ]
  },
  {
    id: 'soupes',
    titleFr: 'Soupes & Menus Midi',
    titleEn: 'Soups & Lunch Menus',
    items: [
      { id: 's1', number: 'A1', nameZh: 'RAVIOL汤', nameFr: 'Soupe traditionnelle aux raviolis', nameEn: 'Traditional dumpling soup', price: '14,00 €' },
      { id: 's2', number: 'AT', nameZh: '猪肉水饺', nameFr: 'Soupe de raviolis au porc maison', nameEn: 'Pork dumpling soup', price: '14,00 €' },
      { id: 's3', number: 'AT', nameZh: '猪肉炖粉条', nameFr: 'Marmite de vermicelles et porc braisé', nameEn: 'Pork & vermicelli hot pot', price: '14,00 €', badge: 'Marmite' },
      { id: 'm1', number: 'MIDI', nameZh: '午餐套餐 14.80€', nameFr: 'Menu Midi Gourmand (Entrée + Plat + Dessert)', nameEn: 'Gourmet Lunch Menu (Starter + Main + Dessert)', price: '14,80 €', badge: 'Menu Midi' },
      { id: 'm2', number: 'MIDI', nameZh: '午餐套餐 10.80€', nameFr: 'Menu Midi Express (Entrée + Plat)', nameEn: 'Express Lunch Menu (Starter + Main)', price: '10,80 €', badge: 'Menu Midi' },
    ]
  }
];

export const REAL_REVIEWS: Review[] = [
  {
    id: 1,
    lang: 'fr',
    text: "A répéter!! 🔁 🤩 L'ambiance est chaleureuse, et on sent tout de suite que c'est un endroit où la cuisine est faite maison avec des produits frais. Chaque plat est hyper goûteux, authentique et parfaitement équilibré, un vrai régal."
  },
  {
    id: 2,
    lang: 'fr',
    text: "Personnel gentil, service au top, j'ai adoré les raviolis au boeuf et ciboulette, le riz sauté maison se mange tout seul, et les aubergines pleines de saveurs!"
  },
  {
    id: 3,
    lang: 'fr',
    text: "Très bon et savoureux. Haricots bien parfumés au goût du poivre de sichuan. Raviolis juteux fais maisons."
  },
  {
    id: 4,
    lang: 'fr',
    text: "Excellent restaurant, la cuisine est faite maison, les propriétaires sont sympathiques et quand vous avez de la chance, vous pouvez les voir préparer à la main les raviolis. Nous avons goûté la marmite piquante de poisson, tofu et chou."
  },
  {
    id: 5,
    lang: 'fr',
    text: "Excellent ! Petit restaurant peu visible. Les plats sont excellents notamment ceux fait maison ! La serveuse seule s'occupe des tables les unes après les autres, normal 😊"
  },
  {
    id: 6,
    lang: 'fr',
    text: "Le top : les aubergines à l'ail et les raviolis boeuf ciboulettes. Très bon petit resto chinois authentique."
  },
  {
    id: 7,
    lang: 'fr',
    text: "Petit restaurant aux plats délicieux ! Tous les plats se valent et ont vraiment du goût. Les prix sont justes, et la propriétaire est très accueillante. L'ambiance est réconfortante."
  },
  {
    id: 8,
    lang: 'fr',
    text: "Un très bon petit resto chinois authentique, avec des plats à partager venus du nord (ravioli) comme du sud de la Chine (salade de poulet à la sichuanaise). Parfait après une séance de sport entre amis. Service charmant."
  },
  {
    id: 9,
    lang: 'fr',
    text: "Restaurant découvert par hasard après le sport dans un des gymnases du coin. C'est le type d'endroit où l'on commande plein de plats et l'on partage tous ensemble. Mention spéciale aux vapeurs et soupes ainsi que le poulet."
  },
  {
    id: 10,
    lang: 'fr',
    text: "Accueil souriant pour ce restaurant où tout est fait maison...même le pain !!! Des raviolis ciboulette et bœuf version Small (10), une soupe vermicelles, porc et tofu et un fameux pain chinois maison. Excellentes saveurs et cuisine artisanale de qualité."
  },
  {
    id: 11,
    lang: 'en',
    text: "Wonderful restaurant, very friendly service. Incredible homemade food. Will definitely go there on a regular basis. Thank you!"
  },
  {
    id: 12,
    lang: 'en',
    text: "I've eaten here 3 times over the past month. The service is great, very friendly and attentive. The food is good, you receive a good portion, well worth the price. The menu midi is a great option."
  },
  {
    id: 13,
    lang: 'fr',
    text: "Un accueil très agréable dans un lieu calme. La cuisine est excellente. Je conseille les aubergines avec un pain à côté. Les portions sont généreuses. Je n'ai pas trouvé meilleur dans d'autres restaurants."
  },
  {
    id: 14,
    lang: 'en',
    text: "Great little genuine Chinese restaurant, you would walk right by it though! Great food and good price! Egg rolls were good, great value!"
  },
  {
    id: 15,
    lang: 'fr',
    text: "Un classique de la restauration chinoise à Paris ! Le service est très chaleureux et attentionné, les plats sont succulents. A tester sans hésitation ! 😁"
  },
  {
    id: 16,
    lang: 'fr',
    text: "Chouette petit restaurant en retrait de la rue, qui ne paie pas de mine mais sert une cuisine chinoise familiale et authentique du Shandong. Le service est accueillant et les portions généreuses."
  },
  {
    id: 17,
    lang: 'fr',
    text: "Tout est fait maison à la main!! C'est une tuerie culinairement parlant. La deco est magnifiquement sobre et épurée. On se sent vraiment au calme et en toute sérénité dans la salle."
  },
  {
    id: 18,
    lang: 'fr',
    text: "Une de mes pépites chinoises du 13eme dans le quartier Chevaleret / Dunois / Jeanne d'Arc !!! Tout y est très bon, préparé maison par un couple aussi gentil que doué au fourneau."
  },
  {
    id: 19,
    lang: 'fr',
    text: "Restaurant incroyable : une toute petite salle, une cuisine d'une vraie finesse, juste délicieuse. L'accueil est chaleureux, bref une totale réussite."
  },
  {
    id: 20,
    lang: 'en',
    text: "Nice authentic Chinese food, the service is very friendly and attentive. The food is cooked with care and passion."
  }
];
