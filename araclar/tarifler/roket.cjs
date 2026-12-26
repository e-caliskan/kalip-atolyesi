module.exports = {
  id: 'roket',
  name: ['Roket', 'Rocket'],
  image: '04-06.png',
  crop: [0, 1041, 1024, 1536],
  erase: [[0, 0, 80, 44], [0, 0, 1024, 3]],
  background: '#FEF7EB',
  inks: [
    { key: 'parlak', color: '#FEC610', name: ['Alevin içi', 'Flame core'] },
    { key: 'sari', color: '#FCAD06', name: ['Yıldızlar, gezegen ve alev', 'Stars, planet and flame'] },
    { key: 'mavi', color: '#61ABD9', match: ['#75BFE8'], name: ['Bulutlar ve pencere', 'Clouds and window'] },
    { key: 'turkuaz', color: '#02A29E', name: ['Alt yazı ve kanatlar', 'Lower text and fins'] },
    { key: 'kirmizi', color: '#E5392B', match: ['#E23524', '#EB473A'], name: ['Roketin ucu ve halka', 'Nose cone and ring'] },
    { key: 'lacivert', color: '#221D56', name: ['Üst yazı ve roket', 'Upper text and rocket'] },
  ],
  text: {
    top: { value: 'Kaan Alp’in', ink: 'lacivert', area: [330, 165, 985, 315] },
    bottom: { value: 'Anı Sandığı', ink: 'turkuaz', area: [340, 300, 955, 430] },
  },
};
