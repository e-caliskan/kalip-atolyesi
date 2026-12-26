module.exports = {
  id: 'gokkusagi',
  name: ['Gökkuşağı', 'Rainbow'],
  image: '01-03.png',
  crop: [0, 1041, 1024, 1536],
  erase: [[0, 0, 80, 56], [0, 0, 1024, 3]],
  background: '#FEFAF2',
  inks: [
    { key: 'sari', color: '#F6BB42', match: ['#F5B00E'], name: ['Sarı kuşak ve yıldızlar', 'Yellow band and stars'] },
    { key: 'bulut', color: '#91C2D9', name: ['Bulutlar', 'Clouds'] },
    { key: 'mavi', color: '#80B3D0', name: ['Mavi kuşak', 'Blue band'] },
    { key: 'yesil', color: '#7C9B62', name: ['Yeşil kuşak', 'Green band'] },
    { key: 'mercan', color: '#EB6A4D', name: ['Kalp', 'Heart'] },
    { key: 'kiremit', color: '#CD5C32', name: ['Kiremit kuşak', 'Rust band'] },
    { key: 'zeytin', color: '#5B6E32', name: ['Dallar', 'Branches'] },
    { key: 'koyuyesil', color: '#425526', name: ['Alt yazı', 'Lower text'] },
    { key: 'kahve', color: '#56290D', name: ['Üst yazı', 'Upper text'] },
  ],
  text: {
    top: { value: 'Kaan Alp’in', ink: 'kahve', area: [170, 230, 860, 385] },
    bottom: { value: 'Anı Sandığı', ink: 'koyuyesil', area: [220, 370, 810, 495] },
  },
};
