/** Curated Unsplash real property / architecture photos */
export const REAL_ESTATE_IMAGES = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=85',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=85',
  'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=85',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=85',
  'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=85',
  'https://images.unsplash.com/photo-1600047509807-ba8f86d6294e?w=800&q=85',
  'https://images.unsplash.com/photo-1600210492486-724fe41c20aa?w=800&q=85',
  'https://images.unsplash.com/photo-1605276374104-de2cfabd4fdf?w=800&q=85',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=85',
  'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=85',
  'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=85',
  'https://images.unsplash.com/photo-1570129477492-879c2af878f2?w=800&q=85',
  'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=85',
  'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=85',
  'https://images.unsplash.com/photo-1600573472591-ee6b8c0c2c1e?w=800&q=85',
  'https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=800&q=85',
  'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=85',
  'https://images.unsplash.com/photo-1600585152915-d208bec867a1?w=800&q=85',
  'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=85',
  'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=800&q=85',
];

export function getPropertyImages(seed: number, count: number): string[] {
  const images: string[] = [];
  for (let i = 0; i < count; i++) {
    images.push(REAL_ESTATE_IMAGES[(seed + i) % REAL_ESTATE_IMAGES.length]);
  }
  return images;
}
