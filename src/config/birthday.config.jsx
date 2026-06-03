const birthdayConfig = {
  site: {
    title: 'Happy Birthday Rahayu ✨',
    description: 'A special birthday message for Rahayu',
  },

  person: {
    name: 'Rahayu',
    nickname: 'puput',
    birthDate: '2001-12-25',
  },

  message: {
    title: 'Untuk Rahayu ✨',
    content: `
      Selamat ulang tahun.

      Semoga hidup bisa terasa sedikit lebih ringan untukmu.

      Semoga pelan-pelan,
      ada lebih banyak hari yang tenang,
      lebih banyak alasan untuk tersenyum,
      dan lebih banyak hal baik datang
      tanpa harus selalu kamu perjuangkan sendirian.

      Apa pun yang sedang atau pernah kamu lalui,
      terima kasih sudah bertahan sampai hari ini.

      Aku harap tahun ini memperlakukanmu dengan lebih baik.

      You did well.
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
    file: `${import.meta.env.BASE_URL}music/happy.mp3`
  },

  ui: {
    openButton: 'Open ✨',
    endingText: 'Forever grateful for you ✨',
  },

  quote: {
    enabled: true,

    source: 'Mazmur 20:5 TB',

    content: `
      Kiranya diberikan-Nya kepadamu
      apa yang kaukehendaki dan
      dijadikan-Nya berhasil
      apa yang kaurancangkan.
    `,

    url: 'https://www.bible.com/id/bible/306/PSA.20.5.TB',
  },
}

export default birthdayConfig