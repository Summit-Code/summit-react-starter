// Canonical movie catalog — used throughout the React course
// All sections build on this same data. Do not rename these entries;
// the automated exam tests expect these exact titles.

export const movies = [
  {
    id: 1,
    title: 'Skyline Rescue',
    genre: 'Action',
    price: 12.5,
    showtimes: ['2:00 PM', '5:30 PM', '9:00 PM'],
    posterUrl: '/images/skyline-rescue.jpg',
    description: 'A high-stakes rescue mission plays out across a crumbling city skyline.',
    rating: 'PG-13',
  },
  {
    id: 2,
    title: 'Midnight Comet',
    genre: 'Sci-Fi',
    price: 13.0,
    showtimes: ['1:00 PM', '4:15 PM', '8:30 PM'],
    posterUrl: '/images/midnight-comet.jpg',
    description: 'A comet passing Earth carries an unexpected passenger from another world.',
    rating: 'PG',
  },
  {
    id: 3,
    title: 'Laugh Track',
    genre: 'Comedy',
    price: 10.0,
    showtimes: ['12:30 PM', '3:45 PM', '7:00 PM'],
    posterUrl: '/images/laugh-track.jpg',
    description: 'A small-town comedy writer gets one shot at the big network audition.',
    rating: 'PG',
  },
  {
    id: 4,
    title: 'Signal in the Snow',
    genre: 'Drama',
    price: 11.5,
    showtimes: ['2:30 PM', '6:00 PM', '9:30 PM'],
    posterUrl: '/images/signal-in-the-snow.jpg',
    description: 'Two strangers stranded at a remote mountain station piece together a mystery.',
    rating: 'PG-13',
  },
];

export default movies;
