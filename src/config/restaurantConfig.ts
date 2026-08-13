import heroBbqImage from '../assets/images/courtyard_hero_bbq_1786638082609.jpg';
import undercutTikkaImage from '../assets/images/beef_undercut_tikka_1786638095707.jpg';

export interface MenuItem {
  id: string;
  name: string;
  category: 'bbq' | 'chicken' | 'mutton' | 'sides';
  description: string;
  popular?: boolean;
  image?: string;
  spiceLevel?: 'Mild' | 'Medium' | 'Signature';
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  highlightTag?: string;
  source?: string;
  date?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  caption: string;
}

export const RESTAURANT_CONFIG = {
  name: 'COURTYARD GRILL',
  tagline: 'Small Place. Serious BBQ.',
  location: 'Lahore, Pakistan',
  address: 'Courtyard Grill, Phase 4, DHA, Lahore, Punjab, Pakistan', // Configurable address placeholder
  phone: '+92 300 0000000', // Clear placeholder
  whatsapp: '+923000000000', // Clear placeholder for WhatsApp link
  whatsappFormatted: '+92 300 0000000',
  googleMapsUrl: 'https://maps.google.com/?q=Courtyard+Grill+Lahore', // Configurable Google Maps URL
  googleRating: 4.5,
  reviewCount: 785,
  yearsInService: '5+',
  founder: 'Rehan Qureshi',
  openingHours: '6:00 PM – 1:00 AM (Mon – Sun)',
  instagramUrl: 'https://instagram.com/courtyardgrill.lahore',
  facebookUrl: 'https://facebook.com/courtyardgrill.lahore',
  
  heroImage: heroBbqImage,
  ambianceImage: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1600&q=80',
  storyImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
  
  // Signature dishes highlighted in the Signature section
  signatureDishes: [
    {
      number: '01',
      title: 'BEEF KABABS',
      description: 'Juicy, tender and packed with nostalgic flavor. One of Courtyard Grill\'s most talked-about specialties.',
      image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=800&q=80',
      badge: 'Most Famous'
    },
    {
      number: '02',
      title: 'BEEF UNDERCUT TIKKA',
      description: 'Tender beef undercut grilled to perfection with a balanced level of spice and deep smoky flavor.',
      image: undercutTikkaImage,
      badge: 'Local Legend'
    },
    {
      number: '03',
      title: 'CHARCOAL KUKKAR',
      description: 'A smoky, tender and flavorful specialty with the charcoal character Courtyard Grill is known for.',
      image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=800&q=80',
      badge: 'Charcoal Special'
    },
    {
      number: '04',
      title: 'CHICKEN MALAI BOTI',
      description: 'Tender chicken with a creamy, balanced marinade and subtle smoky finish.',
      image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=800&q=80',
      badge: 'Melt In Mouth'
    },
    {
      number: '05',
      title: 'MUTTON CHOPS',
      description: 'Rich, flavorful chops grilled for a satisfying BBQ experience.',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
      badge: 'Chef Favorite'
    },
    {
      number: '06',
      title: 'BEEF SEEKH KEBAB',
      description: 'Juicy beef seekh kebabs with the perfect balance of seasoning and char.',
      image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=800&q=80',
      badge: 'Authentic Char'
    }
  ],

  // Full Menu (No invented prices - clearly marked)
  menuCategories: [
    { id: 'bbq', name: 'BBQ FAVORITES' },
    { id: 'chicken', name: 'CHICKEN' },
    { id: 'mutton', name: 'MUTTON' },
    { id: 'sides', name: 'SIDES' }
  ],

  menuItems: [
    {
      id: 'm1',
      name: 'Beef Kabab',
      category: 'bbq',
      description: 'Juicy, nostalgic flavor with freshly ground spices and mint accompaniment.',
      popular: true,
      spiceLevel: 'Signature',
      image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'm2',
      name: 'Beef Undercut Tikka',
      category: 'bbq',
      description: 'Prime undercut cutlets marinated in balanced spices and cooked slowly over white charcoal.',
      popular: true,
      spiceLevel: 'Medium',
      image: undercutTikkaImage
    },
    {
      id: 'm3',
      name: 'Beef Seekh Kebab',
      category: 'bbq',
      description: 'Minced beef skewers infused with herbs, charred over high heat for smoky richness.',
      popular: true,
      spiceLevel: 'Signature',
      image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'm4',
      name: 'Beef Boti',
      category: 'bbq',
      description: 'Classic marinated beef cubes grilled over embers until tender and charred.',
      spiceLevel: 'Medium'
    },
    {
      id: 'm5',
      name: 'Beef Bihari Boti',
      category: 'bbq',
      description: 'Ultra tender strips of beef marinated with raw papaya and Bihari spice blend.',
      spiceLevel: 'Signature'
    },
    {
      id: 'm6',
      name: 'Chicken Malai Boti',
      category: 'bbq',
      description: 'Succulent boneless chicken in a velvety cream and white pepper marinade.',
      category: 'chicken',
      popular: true,
      spiceLevel: 'Mild',
      image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'm7',
      name: 'Full Tawa Chicken',
      category: 'chicken',
      description: 'Whole chicken seared on tawa with coarse black pepper and green chili oil.',
      spiceLevel: 'Signature'
    },
    {
      id: 'm8',
      name: 'Charcoal Kukkar',
      category: 'chicken',
      description: 'Whole chicken leg/breast quarters marinated in traditional spices and charcoal roasted.',
      popular: true,
      spiceLevel: 'Medium',
      image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'm9',
      name: 'Mutton Chops',
      category: 'mutton',
      description: 'Tenderized mutton ribs seasoned simply and charred to perfection.',
      popular: true,
      spiceLevel: 'Medium',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'm10',
      name: 'Puri Paratha',
      category: 'sides',
      description: 'Flaky, hot fried parathas served fresh to complement grilled meats.',
      popular: true
    },
    {
      id: 'm11',
      name: 'Naan',
      category: 'sides',
      description: 'Piping hot tandoori naan dough baked over clay coals.'
    },
    {
      id: 'm12',
      name: 'Mint Raita',
      category: 'sides',
      description: 'Refreshing yogurt condiment infused with fresh mint, cumin and green chili.'
    },
    {
      id: 'm13',
      name: 'Imli Sauce',
      category: 'sides',
      description: 'Tangy tamarind chutney crafted to balance the smoky depth of BBQ.'
    }
  ] as MenuItem[],

  // Exact authentic customer reviews provided in prompt
  reviews: [
    {
      id: 'r1',
      author: 'Chef Sumaira Ghufran',
      rating: 5,
      text: 'Beef kabab were juicy and mint raita was a good combo with it.',
      highlightTag: 'BEEF KABABS',
      source: 'Google Review',
      date: '2 months ago'
    },
    {
      id: 'r2',
      author: 'Muhammad Faraz Aslam',
      rating: 5,
      text: 'One of the best beef tikka in Lahore. Their Beef Kababs are also good. Very juicy...',
      highlightTag: 'UNDERCUT TIKKA',
      source: 'Google Review',
      date: '1 month ago'
    },
    {
      id: 'r3',
      author: 'Umair K. Khan',
      rating: 5,
      text: 'Undoubtedly The Beef Kabab Maestro.',
      highlightTag: 'BEEF KABABS',
      source: 'Google Review',
      date: '3 months ago'
    },
    {
      id: 'r4',
      author: 'Awais Mehmood',
      rating: 5,
      text: 'Literally the best beef kebabs I\'ve ever had… soft, juicy, and with such a nostalgic flavor.',
      highlightTag: 'JUICY',
      source: 'Google Review',
      date: '4 months ago'
    },
    {
      id: 'r5',
      author: 'Mubashir Ali',
      rating: 5,
      text: 'The best BBQ in Lahore. Beef undercut tikka and beef seekh kebab are topnotch.',
      highlightTag: 'PAKISTANI BBQ',
      source: 'Google Review',
      date: 'Recent'
    },
    {
      id: 'r6',
      author: 'Mubashir Imam',
      rating: 5,
      text: 'Absolutely amazing BBQ. Beef undercut tikka is the best thing I\'ve ever had in Lahore.',
      highlightTag: 'CHARCOAL FLAVOR',
      source: 'Google Review',
      date: 'Recent'
    },
    {
      id: 'r7',
      author: 'Munawar Afridi',
      rating: 5,
      text: 'Food was exceptional. If you have never tried it you are missing out.',
      highlightTag: 'GREAT SERVICE',
      source: 'Google Review',
      date: '5 months ago'
    },
    {
      id: 'r8',
      author: 'Saad Jarrar',
      rating: 5,
      text: 'Highly recommended for BBQ lovers, One of the juiciest Beef Kabab I have ever had after a long time.',
      highlightTag: 'TENDER',
      source: 'Google Review',
      date: '1 month ago'
    }
  ] as Review[],

  reviewInsightsTags: [
    'BEEF KABABS',
    'UNDERCUT TIKKA',
    'JUICY',
    'TENDER',
    'CHARCOAL FLAVOR',
    'BALANCED SPICES',
    'PAKISTANI BBQ',
    'GREAT SERVICE'
  ],

  gallery: [
    {
      id: 'g1',
      title: 'Charcoal Grilling in Action',
      category: 'GRILL',
      image: heroBbqImage,
      caption: 'Fresh skewers grilled continuously over glowing hardwood charcoal.'
    },
    {
      id: 'g2',
      title: 'Signature Beef Undercut Tikka',
      category: 'DISHES',
      image: undercutTikkaImage,
      caption: 'Tender, juicy cutlets served piping hot with mint raita.'
    },
    {
      id: 'g3',
      title: 'Beef Seekh Kebabs',
      category: 'DISHES',
      image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=1200&q=80',
      caption: 'Charred seekh kebabs infused with local spices and herbs.'
    },
    {
      id: 'g4',
      title: 'Chicken Malai Boti',
      category: 'DISHES',
      image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=1200&q=80',
      caption: 'Creamy marinated chicken skewers with delicate smoky char.'
    },
    {
      id: 'g5',
      title: 'Mutton Chops on the Ember',
      category: 'GRILL',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
      caption: 'Premium mutton chops grilled to succulent perfection.'
    },
    {
      id: 'g6',
      title: 'Courtyard Evening Ambiance',
      category: 'ATMOSPHERE',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
      caption: 'The cozy, intimate outdoor dining vibe at Courtyard Grill.'
    }
  ] as GalleryItem[]
};
