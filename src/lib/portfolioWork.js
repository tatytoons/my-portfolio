export const illustrationStudies = [
  {
    title: 'Sonic and Tails · Green Hill',
    src: 'illustrations/sonic-green-hill.jpg',
    alt: 'Hand-drawn Sonic and Tails artwork in a colorful Green Hill landscape.',
  },
  {
    title: 'Sonic · Pixel Art Study',
    src: 'illustrations/sonic-pixel-art.jpg',
    alt: 'Black-and-white pixel-art-style Sonic scene with a city skyline and game-inspired landscape.',
  },
  {
    title: 'Sonic and Tails · Character Study',
    src: 'illustrations/sonic-tails-study.jpg',
    alt: 'Yellow-toned hand-drawn character study of Sonic and Tails.',
  },
  {
    title: 'Pikachu · Paper Collage',
    src: 'illustrations/pikachu-collage.jpg',
    alt: 'Colorful paper-collage artwork of Pikachu surrounded by lightning and bright shapes.',
  },
]

export const characterStudies = [
  { title: 'Character animation 1', src: 'animation-artwork.mp4' },
  { title: 'Character animation 2', src: 'animation-artwork-2.mp4' },
  { title: 'Character animation 3', src: 'animation-artwork-3.mp4' },
]

export const animationStudies = [
  ...characterStudies,
  {
    title: 'Mixed-Media Animation Study',
    src: 'mixed-media-animation.mp4',
    poster: 'mixed-media-animation-poster.jpg',
  },
]

export const characterLoops = {
  banner: { title: 'Homepage Character Loop', src: 'hero-character-transparent.png' },
  about: { title: 'About Me Character Loop', src: 'about-character-transparent.png' },
  faq: { title: 'FAQ Character Loop', src: 'faq-character.png' },
}
