export const products = [
  {
    id: 'nbk-khadi-heritage',
    name: 'Khadi Heritage Journal',
    category: 'Notebooks',
    price: 1490,
    badge: 'New Arrival',
    image:
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80',
    description: 'Handmade khadi paper with artisan thread binding.',
    longDescription:
      'Built with 120 GSM cotton-rag khadi paper and hand-stitched spine. Designed for fountain pens, sketching, and archival journaling in Indian weather.',
  },
  {
    id: 'nbk-jaipur-marble',
    name: 'Jaipur Marble Notebook',
    category: 'Notebooks',
    price: 1890,
    badge: 'Limited Edition',
    image:
      'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80',
    description: 'Marble-patterned hard cover inspired by Jaipur motifs.',
    longDescription:
      'A5 notebook with flat-lay sewn binding and acid-free ivory stock. The cover pattern references hand-inlaid stonework from Rajasthan ateliers.',
  },
  {
    id: 'nbk-banaras-silk',
    name: 'Banaras Silk Bound Notebook',
    category: 'Notebooks',
    price: 2490,
    image:
      'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80',
    description: 'Loom-textured silk finish with deckled page edges.',
    longDescription:
      'Inspired by Banarasi weave textures, this premium notebook uses 192 fountain-pen-safe pages and reinforced corners for daily carry.',
  },
  {
    id: 'nbk-mysore-ledger',
    name: 'Mysore Leather Ledger',
    category: 'Notebooks',
    price: 3290,
    image:
      'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&w=1200&q=80',
    description: 'Vegetable-tanned leather ledger with brass corners.',
    longDescription:
      'A premium ruled ledger crafted for founders, collectors, and legal journaling. Features stitched signatures and a robust lay-flat spine.',
  },
  {
    id: 'pen-deccan-brass',
    name: 'Deccan Brass Fountain Pen',
    category: 'Fountain Pens',
    price: 4590,
    badge: 'New Arrival',
    image:
      'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=1200&q=80',
    description: 'Balanced brass barrel with a precision steel nib.',
    longDescription:
      'Machined brass body with matte lacquer grip and tuned feed. Delivers smooth, consistent flow for long handwriting sessions.',
  },
  {
    id: 'pen-udaipur-resin',
    name: 'Udaipur Ivory Resin Pen',
    category: 'Fountain Pens',
    price: 5290,
    badge: 'Limited Edition',
    image:
      'https://images.unsplash.com/photo-1510936111840-65e151ad71bb?auto=format&fit=crop&w=1200&q=80',
    description: 'Polished ivory-tone resin with rhodium appointments.',
    longDescription:
      'Inspired by palatial stone palettes from Udaipur, this pen combines lightweight luxury with a hand-finished medium nib.',
  },
  {
    id: 'pen-malabar-ebonite',
    name: 'Malabar Ebonite Pen',
    category: 'Fountain Pens',
    price: 3890,
    image:
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80',
    description: 'Classic ebonite body with warm tactile grip.',
    longDescription:
      'A traditional Indian ebonite construction adapted for modern balance. Built for writers who prefer feedback-rich nib feel.',
  },
  {
    id: 'pen-kolkata-calligraphy',
    name: 'Kolkata Calligraphy Pen Set',
    category: 'Fountain Pens',
    price: 2890,
    image:
      'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80',
    description: 'Interchangeable nib set for expressive scripts.',
    longDescription:
      'Includes three nib widths tuned for English and Devanagari calligraphy. A refined starter for invitation and letter artists.',
  },
  {
    id: 'ink-indigo-monsoon',
    name: 'Indigo Monsoon Ink',
    category: 'Ink',
    price: 690,
    badge: 'New Arrival',
    image:
      'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80',
    description: 'Deep indigo archival ink with elegant shading.',
    longDescription:
      'A saturated blue-black formula inspired by indigo dye vats. Optimized for clean edges on cotton and premium woodfree papers.',
  },
  {
    id: 'ink-kesari-saffron',
    name: 'Kesari Saffron Ink',
    category: 'Ink',
    price: 790,
    badge: 'Limited Edition',
    image:
      'https://images.unsplash.com/photo-1517971129774-8a2b38fa128e?auto=format&fit=crop&w=1200&q=80',
    description: 'Warm saffron orange ink with soft gold undertones.',
    longDescription:
      'Small-batch ceremonial ink designed for signatures, headers, and celebration notes with controlled dry time and crisp line quality.',
  },
  {
    id: 'ink-nilgiri-teal',
    name: 'Nilgiri Teal Ink',
    category: 'Ink',
    price: 740,
    image:
      'https://images.unsplash.com/photo-1517971129774-8a2b38fa128e?auto=format&fit=crop&w=1200&q=80',
    description: 'Cool mountain teal with balanced saturation.',
    longDescription:
      'A smooth-flowing teal blend inspired by Nilgiri landscapes. Performs exceptionally on fine and medium fountain pen nibs.',
  },
  {
    id: 'ink-gulmohar-royal',
    name: 'Royal Gulmohar Ink',
    category: 'Ink',
    price: 860,
    image:
      'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80',
    description: 'Rich crimson ink inspired by gulmohar blooms.',
    longDescription:
      'Vivid red with excellent legibility and controlled feathering. Ideal for editorial marks, artistic annotations, and personal letters.',
  },
]

const productsById = new Map(products.map((product) => [product.id, product]))

export const findProductById = (id) => productsById.get(id)
