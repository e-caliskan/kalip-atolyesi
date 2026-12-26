module.exports = {
  id: 'aslan',
  name: ['Taçlı Aslan', 'Crowned Lion'],
  image: '07-09.png',
  crop: [0, 1049, 1024, 1536],
  erase: [[0, 0, 80, 52], [0, 0, 1024, 3]],
  background: '#FEF9EF',
  inks: [
    { key: 'krem', color: '#FEEDD1', name: ['Ağız çevresi', 'Muzzle'] },
    { key: 'sari', color: '#FEBF26', match: ['#FBAF02'], name: ['Yüz, taç ve yıldız', 'Face, crown and star'] },
    { key: 'amber', color: '#E48902', name: ['Kulak içi', 'Inner ears'] },
    { key: 'turuncu', color: '#DB5912', name: ['Yele', 'Mane'] },
    { key: 'kiremit', color: '#BC4307', name: ['Alt yazı', 'Lower text'] },
    { key: 'teal', color: '#03615F', name: ['Defne ve elmaslar', 'Laurel and diamonds'] },
    { key: 'kahve', color: '#471E0E', name: ['Üst yazı, gözler ve burun', 'Upper text, eyes and nose'] },
  ],
  text: {
    top: { value: 'Kaan Alp’in', ink: 'kahve', area: [385, 90, 1020, 258] },
    bottom: { value: 'Anı Sandığı', ink: 'kiremit', area: [410, 252, 995, 390] },
  },
  // Birbirine değen harflerin sınırları.
  splits: [
    [482, 180, 496, 232],
    [543, 180, 558, 232],
    [608, 178, 623, 232],
    [781, 188, 797, 234],
    [932, 188, 946, 234],
    [670, 285, 686, 358],
    [794, 285, 809, 358],
  ],
  // Ğ harfinin işareti ile gövdesi arasındaki boşluk.
  fixes: [{ line: [[903, 284.6], [934, 284.6]], width: 1.7, ink: null }],
};
