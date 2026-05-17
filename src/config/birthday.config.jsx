const birthdayConfig = {
  site: {
    title: 'Happy Birthday Putri ✨',
    description: 'A special birthday message for Putri',
  },

  person: {
    name: 'Putri',
    nickname: 'puput',
    birthDate: '2000-12-25',
  },

  message: {
    title: 'Untuk Putri ✨',
    content: `
Selamat ulang tahun.

Semoga semua hal baik selalu datang kepadamu.
Terima kasih sudah bertahan sejauh ini.
`,
  },

  theme: {
    mode: 'galaxy',
    primaryColor: '#ffd700',
  },

  effects: {
    stars: true,
    glow: true,
    confetti: true,
  },

  animation: {
    duration: {
      hover: 0.3,
      fade: 0.6,
      reveal: 1,
    },

    easing: 'easeInOut',
  },

  music: {
    enabled: true,
    autoplay: false,
    volume: 0.5,
    file: '/music/happy.mp3',
  },

  ui: {
    openButton: 'Open ✨',
    endingText: 'Forever grateful for you ✨',
  },

  quote: {
    enabled: true,

    source: 'Mazmur 20:5 TB',

    content: `
        Kiranya diberikan-Nya kepadamu apa yang kaukehendaki dan dijadikan-Nya berhasil apa yang kaurancangkan.
    `,
 },
}

export default birthdayConfig