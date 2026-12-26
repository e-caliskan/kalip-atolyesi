module.exports = {
  id: 'uykucu-ayi',
  name: ['Uykucu Ayı', 'Sleepy Bear'],
  image: '01-03.png',
  crop: [0, 0, 1024, 529],
  erase: [[0, 0, 80, 62]],
  background: '#FEFAF2',
  inks: [
    { key: 'krem', color: '#F8DDAF', match: ['#FCDEB0', '#F5D8A9'], name: ['Burun, kulak içi ve tabanlar', 'Muzzle, inner ears and paws'] },
    { key: 'sari', color: '#FEBC2D', match: ['#F5B00F'], name: ['Ay ve yıldızlar', 'Moon and stars'] },
    { key: 'mavi', color: '#8AC2E1', name: ['Bulutlar', 'Clouds'] },
    { key: 'kol', color: '#DA9754', match: ['#D69451'], name: ['Ön kol ve ayak', 'Front arm and foot'] },
    { key: 'kahve', color: '#C98545', name: ['Ayı', 'Bear'] },
    { key: 'mercan', color: '#FA654E', name: ['Kalp', 'Heart'] },
    { key: 'koyu', color: '#A2622C', match: ['#A8662C'], name: ['Ayının gövdesi', 'Bear body'] },
    { key: 'yesil', color: '#10615D', name: ['Alt yazı', 'Lower text'] },
    { key: 'lacivert', color: '#092349', name: ['Üst yazı ve yüz çizgileri', 'Upper text and face lines'] },
  ],
  text: {
    top: { value: 'Kaan Alp’in', ink: 'lacivert', area: [325, 135, 1005, 290] },
    bottom: { value: 'Anı Sandığı', ink: 'yesil', area: [395, 290, 1000, 445] },
  },
};
