
import { MarvelShot, MovieInfo } from './types';

export const MOVIES: MovieInfo[] = [
  {
    id: 'm1',
    title: 'Avengers: Endgame',
    year: 2019,
    director: 'Anthony and Joe Russo',
    cast: ['Robert Downey Jr.', 'Chris Evans', 'Scarlett Johansson', 'Chris Hemsworth'],
    synopsis: 'After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to restore balance to the universe.',
    phase: 'Phase 3'
  },
  {
    id: 'm2',
    title: 'Iron Man',
    year: 2008,
    director: 'Jon Favreau',
    cast: ['Robert Downey Jr.', 'Gwyneth Paltrow', 'Jeff Bridges'],
    synopsis: 'After being held captive in an Afghan cave, billionaire engineer Tony Stark creates a unique weaponized suit of armor to fight evil.',
    phase: 'Phase 1'
  },
  {
    id: 'm3',
    title: 'Guardians of the Galaxy',
    year: 2014,
    director: 'James Gunn',
    cast: ['Chris Pratt', 'Zoe Saldana', 'Dave Bautista', 'Bradley Cooper'],
    synopsis: 'A group of intergalactic criminals must pull together to stop a fanatical warrior with plans to purge the universe.',
    phase: 'Phase 2'
  },
  {
    id: 'm4',
    title: 'Black Panther',
    year: 2018,
    director: 'Ryan Coogler',
    cast: ['Chadwick Boseman', 'Michael B. Jordan', 'Lupita Nyong\'o'],
    synopsis: 'T\'Challa, heir to the hidden but advanced kingdom of Wakanda, must step forward to lead his people into a new future.',
    phase: 'Phase 3'
  },
  {
    id: 'm5',
    title: 'Doctor Strange',
    year: 2016,
    director: 'Scott Derrickson',
    cast: ['Benedict Cumberbatch', 'Chiwetel Ejiofor', 'Rachel McAdams'],
    synopsis: 'While on a journey of physical and spiritual healing, a brilliant neurosurgeon is drawn into the world of the mystic arts.',
    phase: 'Phase 3'
  },
  {
    id: 'm6',
    title: 'Spider-Man: No Way Home',
    year: 2021,
    director: 'Jon Watts',
    cast: ['Tom Holland', 'Zendaya', 'Benedict Cumberbatch'],
    synopsis: 'With Spider-Man\'s identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear.',
    phase: 'Phase 4'
  }
];

export const SHOTS: MarvelShot[] = [
  {
    id: 's1',
    title: 'Avengers Assemble',
    movieId: 'm1',
    imageUrl: 'https://picsum.photos/id/10/1920/1080', // Placeholder for "Avengers Assemble"
    description: 'The iconic moment where all heroes stand together against Thanos\' army.',
    likes: 1240,
    dislikes: 12
  },
  {
    id: 's2',
    title: 'Iron Man Mark III Suit up',
    movieId: 'm2',
    imageUrl: 'https://picsum.photos/id/11/1920/1080',
    description: 'Tony Stark testing his first high-altitude flight in the red and gold armor.',
    likes: 890,
    dislikes: 5
  },
  {
    id: 's3',
    title: 'The Milano in Space',
    movieId: 'm3',
    imageUrl: 'https://picsum.photos/id/12/1920/1080',
    description: 'The Guardians\' ship drifting through a neon-colored nebula.',
    likes: 750,
    dislikes: 15
  },
  {
    id: 's4',
    title: 'Wakanda Forever Ritual',
    movieId: 'm4',
    imageUrl: 'https://picsum.photos/id/13/1920/1080',
    description: 'T\'Challa standing at the edge of the Warrior Falls.',
    likes: 1100,
    dislikes: 8
  },
  {
    id: 's5',
    title: 'The Mirror Dimension',
    movieId: 'm5',
    imageUrl: 'https://picsum.photos/id/14/1920/1080',
    description: 'A mind-bending architecture shifting shot from London.',
    likes: 930,
    dislikes: 20
  },
  {
    id: 's6',
    title: 'Three Spideys',
    movieId: 'm6',
    imageUrl: 'https://picsum.photos/id/15/1920/1080',
    description: 'The ultimate web-swinging collaboration on the Statue of Liberty.',
    likes: 2500,
    dislikes: 45
  },
  {
    id: 's7',
    title: 'Captain Marvel Ascent',
    movieId: 'm1',
    imageUrl: 'https://picsum.photos/id/16/1920/1080',
    description: 'Carol Danvers glowing with cosmic energy in space.',
    likes: 670,
    dislikes: 80
  },
  {
    id: 's8',
    title: 'Portals Scene',
    movieId: 'm1',
    imageUrl: 'https://picsum.photos/id/17/1920/1080',
    description: 'Doctor Strange and Wong opening massive portals as reinforcements arrive.',
    likes: 1800,
    dislikes: 10
  }
];
