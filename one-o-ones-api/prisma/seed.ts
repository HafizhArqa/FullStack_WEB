import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const initialProducts = [
  {
    name: 'Astral Horizon Heavyweight Gold 180g Vinyl',
    category: 'Vinyl',
    price: 36,
    stock: 12,
    editionBadge: 'Bold Edition',
    description:
      'Piringan hitam 180g audiophile gold-marbled dengan gatefold jacket eksklusif dan lyric booklet.',
    icon: 'disc',
    themeColor: 'amber',
  },
  {
    name: '8-Bit Odyssey Chiptune Hologram Vinyl',
    category: 'Vinyl',
    price: 34,
    stock: 8,
    editionBadge: 'Retro Pixel',
    description:
      'Vinyl berdesain hologram dengan 12 trek chiptune synthesizer dan cover art bergaya arcade retro.',
    icon: 'cube',
    themeColor: 'cyan',
  },
  {
    name: 'Ocean Lullaby Aqua Swirl Vinyl Edition',
    category: 'Vinyl',
    price: 38,
    stock: 5,
    editionBadge: 'Bioluminescent',
    description:
      'Edisi swirl aqua laut dengan efek glow-in-the-dark pada vinyl sleeve dan art print bernomor seri.',
    icon: 'globe',
    themeColor: 'teal',
  },
  {
    name: 'Analog Sessions Demo Cassette Tape',
    category: 'Cassette',
    price: 18,
    stock: 20,
    editionBadge: 'Vintage Tape',
    description:
      'Kaset pita analog C-60 smokey tint berisi demo rekaman live studio dan unreleased rehearsal tracks.',
    icon: 'cassette',
    themeColor: 'purple',
  },
  {
    name: 'Astral Horizon Monogram Heavyweight Tee',
    category: 'Apparel',
    price: 32,
    stock: 25,
    editionBadge: 'Official Merch',
    description:
      'Kaos 240gsm 100% heavy cotton comb dengan sablon puff print logo ONE \'O ONES dan jadwal tur dunia.',
    icon: 'apparel',
    themeColor: 'amber',
  },
  {
    name: '8-Bit Neon Arcade Oversized Hoodie',
    category: 'Apparel',
    price: 58,
    stock: 14,
    editionBadge: 'Limited Edition',
    description:
      'Hoodie fleece tebal bernuansa cyber-neon dengan bordir pixel font di lengan dan dada.',
    icon: 'bolt',
    themeColor: 'cyan',
  },
  {
    name: 'Ocean Depths Metallic Enamel Pin Set',
    category: 'Collectible',
    price: 15,
    stock: 30,
    editionBadge: 'Special Pack',
    description:
      'Set 4 pin enamel logam keras bergambar ikon lumba-lumba cyber dan gelombang suara analog.',
    icon: 'star',
    themeColor: 'teal',
  },
];

async function main() {
  const existingCount = await prisma.product.count();

  if (existingCount > 0) {
    console.log(
      `Database sudah memiliki ${existingCount} produk. Lewati seeding awal.`,
    );
    return;
  }

  const result = await prisma.product.createMany({
    data: initialProducts,
  });

  console.log(
    `Seeding berhasil: ${result.count} produk ONE 'O ONES ditambahkan ke PostgreSQL.`,
  );
}

main()
  .catch((error) => {
    console.error('Gagal melakukan seeding:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

