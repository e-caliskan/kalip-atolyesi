module.exports = {
  id: 'tilki',
  name: ['Uyuyan Tilki', 'Sleeping Fox'],
  image: '07-09.png',
  crop: [0, 0, 1024, 557],
  erase: [[0, 0, 80, 50]],
  background: '#FEF9EF',
  inks: [
    { key: 'krem', color: '#FEEACB', match: ['#FDE0AF'], name: ['Tilkinin yüzü ve mantar', 'Fox face and mushroom'] },
    { key: 'sari', color: '#F5AD02', name: ['Ay ve yıldızlar', 'Moon and stars'] },
    { key: 'acikyesil', color: '#86A45C', name: ['Küçük çam', 'Small pine'] },
    { key: 'turuncu', color: '#DE5D16', name: ['Tilki', 'Fox'] },
    { key: 'kirmizi', color: '#D03710', name: ['Mantarın şapkası', 'Mushroom cap'] },
    { key: 'koyuturuncu', color: '#BD4911', name: ['Tilkinin gölgeleri', 'Fox shading'] },
    { key: 'yaprak', color: '#436B2F', name: ['Yapraklar', 'Leaves'] },
    { key: 'kahve', color: '#82350F', name: ['Alt yazı', 'Lower text'] },
    { key: 'koyuyesil', color: '#1F4A21', match: ['#225428'], name: ['Üst yazı ve büyük çam', 'Upper text and tall pine'] },
    { key: 'koyukahve', color: '#451F0E', name: ['Gözler ve burun', 'Eyes and nose'] },
  ],
  text: {
    top: { value: 'Kaan Alp’in', ink: 'koyuyesil', area: [35, 140, 712, 310] },
    bottom: { value: 'Anı Sandığı', ink: 'kahve', area: [70, 298, 645, 435] },
  },
  // Birbirine değen harflerin sınırları.
  splits: [
    [141, 235, 156, 284],
    [209, 235, 224, 284],
    [280, 225, 296, 284],
    [473, 235, 488, 286],
    [460, 312, 475, 400],
  ],
};
