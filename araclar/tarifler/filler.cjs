module.exports = {
  id: 'filler',
  name: ['Sevgi Dolu Filler', 'Loving Elephants'],
  image: '07-09.png',
  crop: [0, 562, 1024, 1045],
  erase: [[0, 0, 80, 48], [0, 0, 1024, 3]],
  background: '#FEF9EF',
  inks: [
    { key: 'krem', color: '#FDEED4', name: ['Tırnaklar', 'Toenails'] },
    { key: 'sari', color: '#F7AF03', name: ['Güneş ve lale', 'Sun and tulip'] },
    { key: 'acikteal', color: '#6CBAB4', name: ['Küçük fil', 'Small elephant'] },
    { key: 'acikmavi', color: '#6097C7', name: ['Büyük fil', 'Big elephant'] },
    { key: 'mercan', color: '#EF573E', name: ['Kalpler', 'Hearts'] },
    { key: 'teal', color: '#278F90', name: ['Küçük filin kulağı', 'Small elephant ear'] },
    { key: 'yesil', color: '#577D33', name: ['Yapraklar', 'Leaves'] },
    { key: 'mavi', color: '#326BA2', name: ['Büyük filin kulağı', 'Big elephant ear'] },
    { key: 'koyuteal', color: '#035955', name: ['Alt yazı', 'Lower text'] },
    { key: 'lacivert', color: '#1F2F61', name: ['Üst yazı', 'Upper text'] },
    { key: 'kahve', color: '#391A0B', name: ['Gözler ve gülümsemeler', 'Eyes and smiles'] },
  ],
  text: {
    top: { value: 'Kaan Alp’in', ink: 'lacivert', area: [270, 140, 805, 280] },
    bottom: { value: 'Anı Sandığı', ink: 'koyuteal', area: [260, 270, 795, 395] },
  },
  // Birbirine değen harflerin sınırları.
  splits: [
    [355, 225, 368, 264],
    [409, 225, 422, 264],
    [463, 222, 476, 264],
    [611, 232, 625, 268],
    [731, 228, 746, 266],
    [502, 302, 518, 366],
    [613, 297, 628, 366],
  ],
  fixes: [
    // Krem yalnızca tırnaklarda kullanılır. Güneşin kenarındaki yanlış eşleşmeyi siler.
    { area: [[0, 0], [1024, 0], [1024, 400], [0, 400]], ink: null, only: ['krem'] },
    // Tırnak aralarını kalemin gireceği kadar açar.
    { line: [[122.8, 430], [122.8, 460]], width: 4.8, ink: 'acikmavi', only: ['krem', 'acikmavi'] },
    { line: [[218, 430], [218, 460]], width: 4.8, ink: 'acikmavi', only: ['krem', 'acikmavi'] },
    { line: [[841, 434], [841, 458]], width: 4.6, ink: 'acikteal', only: ['krem', 'acikteal'] },
    { line: [[919, 434], [919, 460]], width: 4.6, ink: 'acikteal', only: ['krem', 'acikteal'] },
    // Ğ harfinin işareti ile gövdesi arasındaki boşluk.
    { line: [[712, 301], [744, 301]], width: 1.7, ink: null },
  ],
};
