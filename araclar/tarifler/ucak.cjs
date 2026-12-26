module.exports = {
  id: 'ucak',
  name: ['Uçak', 'Airplane'],
  image: '04-06.png',
  crop: [0, 538, 1024, 1036],
  erase: [[0, 0, 80, 48], [0, 0, 1024, 3]],
  background: '#FEF7EB',
  inks: [
    { key: 'mavi', color: '#7DC3EA', match: ['#5AB9E5'], name: ['Bulutlar ve uçağın izi', 'Clouds and trail'] },
    { key: 'sari', color: '#F9A905', match: ['#FDB002'], name: ['Yıldızlar ve uçağın burnu', 'Stars and plane nose'] },
    { key: 'kirmizi', color: '#CC241A', match: ['#E13324'], name: ['Alt yazı ve uçak', 'Lower text and plane'] },
    { key: 'koyumavi', color: '#084A96', name: ['Kanatlar', 'Wings'] },
    { key: 'lacivert', color: '#0D1D4D', match: ['#11326A'], name: ['Üst yazı ve pervane', 'Upper text and propeller'] },
  ],
  text: {
    top: { value: 'Kaan Alp’in', ink: 'lacivert', area: [70, 195, 735, 375], angle: -4.5 },
    bottom: { value: 'Anı Sandığı', ink: 'kirmizi', area: [140, 330, 720, 475], angle: -4.5 },
  },
  // Kuyruk kanadını gövdeden ayıran ince beyaz çizgi.
  fixes: [
    {
      line: [[616, 143], [630, 137], [645, 133.5], [661, 132.5], [674, 134.5], [680, 141], [678, 150], [668, 160], [656, 167], [644, 173]],
      width: 3,
      ink: null,
    },
  ],
};
