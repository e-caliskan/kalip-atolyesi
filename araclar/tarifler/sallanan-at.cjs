module.exports = {
  id: 'sallanan-at',
  name: ['Sallanan At', 'Rocking Horse'],
  image: '10-12.png',
  crop: [0, 0, 1024, 551],
  erase: [[0, 0, 80, 56]],
  background: '#FEF9ED',
  inks: [
    { key: 'krem', color: '#FEEFCC', match: ['#F3DBAD', '#FBEFCF'], name: ['Eyer kenarı ve burunluk', 'Saddle trim and noseband'] },
    { key: 'altin', color: '#E1A002', name: ['Yıldızlar ve sarı bayraklar', 'Stars and yellow flags'] },
    { key: 'ahsap', color: '#C47C1F', match: ['#DA701A'], name: ['Sallanma ayağı', 'Rocker'] },
    { key: 'mavi', color: '#2C9CC4', name: ['Mavi bayrak', 'Blue flag'] },
    { key: 'kahve', color: '#974118', name: ['At', 'Horse'] },
    { key: 'kirmizi', color: '#B51518', match: ['#C11719'], name: ['Alt yazı, eyer ve bayraklar', 'Lower text, saddle and flags'] },
    { key: 'lacivert', color: '#0D2248', name: ['Üst yazı, yele ve kuyruk', 'Upper text, mane and tail'] },
  ],
  text: {
    top: { value: 'Kaan Alp’in', ink: 'lacivert', area: [382, 180, 1015, 330] },
    bottom: { value: 'Anı Sandığı', ink: 'kirmizi', area: [405, 322, 992, 445] },
  },
  // Bayrak ipinin kısa parçaları sarı bayraklarla birlikte boyanır.
  fixes: [{ area: [[340, 0], [1000, 0], [1000, 100], [340, 100]], ink: 'altin', only: ['ahsap', 'kahve'] }],
  // Birbirine değen harflerin sınırları.
  splits: [
    [469, 258, 484, 310],
    [533, 262, 547, 310],
    [593, 258, 608, 310],
    [772, 265, 787, 310],
    [926, 262, 941, 310],
    [787, 352, 802, 420],
  ],
};
