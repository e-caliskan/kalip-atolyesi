module.exports = {
  id: 'lale',
  name: ['Lale ve Güvercin', 'Tulips and Doves'],
  image: '10-12.png',
  crop: [0, 1028, 1024, 1536],
  erase: [[0, 0, 72, 50], [0, 0, 1024, 3]],
  background: '#FEF9ED',
  inks: [
    { key: 'altin', color: '#E1A002', name: ['Sarı kalp', 'Yellow heart'] },
    { key: 'turkuaz', color: '#02A3A5', name: ['Turkuaz yapraklar', 'Turquoise leaves'] },
    { key: 'yesil', color: '#037740', name: ['Lale sapları', 'Tulip stems'] },
    { key: 'kirmizi', color: '#C61218', name: ['Laleler ve kırmızı kalp', 'Tulips and red heart'] },
    { key: 'teal', color: '#02645D', name: ['Alt yazı', 'Lower text'] },
    { key: 'mavi', color: '#014C9B', name: ['Güvercinler', 'Doves'] },
    { key: 'lacivert', color: '#05204A', name: ['Üst yazı', 'Upper text'] },
  ],
  text: {
    top: { value: 'Kaan Alp’in', ink: 'lacivert', area: [205, 170, 822, 308] },
    bottom: { value: 'Anı Sandığı', ink: 'teal', area: [235, 298, 790, 410] },
  },
  // Birbirine değen harflerin sınırları.
  splits: [
    [296, 242, 311, 290],
    [357, 245, 371, 290],
    [418, 242, 433, 290],
    [591, 248, 606, 292],
    [737, 245, 752, 292],
  ],
  // Lale yapraklarının arasındaki ince plastik diller iki geçişte de iki ucundan tutunur.
  cuts: [
    { ink: 'kirmizi', at: [60, 215], x: [95, 149] },
    { ink: 'kirmizi', at: [965, 215], x: [873, 927] },
  ],
};
