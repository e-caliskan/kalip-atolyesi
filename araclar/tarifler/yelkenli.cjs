module.exports = {
  id: 'yelkenli',
  name: ['Yelkenli', 'Sailboat'],
  image: '04-06.png',
  crop: [0, 0, 1024, 533],
  erase: [[0, 0, 80, 56]],
  background: '#FEF7EB',
  inks: [
    { key: 'krem', color: '#F3E5C8', match: ['#E7D8BA'], name: ['Deniz fenerinin gövdesi', 'Lighthouse tower'] },
    { key: 'sari', color: '#FDB007', name: ['Güneş ve sarı yelken', 'Sun and yellow sail'] },
    { key: 'acikmavi', color: '#7AC3EA', name: ['Gemi pencereleri', 'Portholes'] },
    { key: 'tas', color: '#B4A38E', name: ['Kayalar', 'Rocks'] },
    { key: 'turkuaz', color: '#02A3A2', name: ['Alt yazı ve ön dalga', 'Lower text and front wave'] },
    { key: 'kirmizi', color: '#E23627', match: ['#EC4639'], name: ['Kırmızı yelken ve fener', 'Red sail and lighthouse'] },
    { key: 'mavi', color: '#0262B1', name: ['Dalgalar', 'Waves'] },
    { key: 'lacivert', color: '#0C1B4B', match: ['#0F2F62', '#0F346C'], name: ['Üst yazı, gemi ve martılar', 'Upper text, boat and gulls'] },
  ],
  text: {
    top: { value: 'Kaan Alp’in', ink: 'lacivert', area: [280, 140, 900, 290] },
    bottom: { value: 'Anı Sandığı', ink: 'turkuaz', area: [335, 278, 880, 395] },
  },
  // Fenerin açık renk gövdesi zemine çok yakın. Alanı elle doldurulur.
  fixes: [{ area: [[921, 262], [982, 262], [998, 437], [903, 437]], ink: 'krem', only: [null] }],
};
