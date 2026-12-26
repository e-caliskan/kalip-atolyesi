module.exports = {
  id: 'bebek-ayaklari',
  name: ['Bebek Ayakları', 'Baby Feet'],
  image: '10-12.png',
  crop: [0, 556, 1024, 1024],
  erase: [[0, 0, 80, 52], [0, 0, 1024, 3]],
  background: '#FEF9ED',
  inks: [
    { key: 'altin', color: '#D59502', name: ['Yıldızlar', 'Stars'] },
    { key: 'turkuaz', color: '#01ABB9', name: ['Ayak izleri', 'Footprints'] },
    { key: 'mercan', color: '#F4584B', name: ['Kalp', 'Heart'] },
    { key: 'yesil', color: '#02463F', name: ['Yazılar', 'Lettering'] },
  ],
  text: {
    top: { value: 'Kaan Alp’in', ink: 'yesil', area: [385, 80, 1020, 225] },
    bottom: { value: 'Anı Sandığı', ink: 'yesil', area: [410, 225, 995, 355] },
  },
  // Birbirine değen harflerin sınırları.
  splits: [
    [473, 158, 488, 212],
    [536, 162, 551, 212],
    [597, 158, 612, 212],
    [774, 165, 789, 212],
    [928, 162, 943, 212],
  ],
};
