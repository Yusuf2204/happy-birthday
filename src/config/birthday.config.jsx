const birthdayConfig = {
  site: {
    title: 'Happy Birthday Alya ✨',
    description: 'A special birthday message for Alya',
  },

  person: {
    name: 'Alya',
    nickname: 'Ayl',
    birthDate: '2001-05-17',
  },

  message: {
    title: 'Untuk Alya ✨',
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
}

export default birthdayConfig