import findit from '../assets/projects/findit.webp'
import evenza from '../assets/projects/evenza.webp'
import evenzaSmall from '../assets/projects/evenza-1041.webp'

export const projects = [
  {
    name: 'FindIt',
    type: 'Desktop app',
    description: 'A campus lost and found app that lets students search for belongings before signing in.',
    technologies: ['Java', 'Swing', 'SQLite'],
    image: { src: findit, width: 1919, height: 1104, alt: 'FindIt dashboard mockup with search and recent lost and found listings' },
    caption: 'Dashboard mockup',
    overview: {
      title: 'FindIt — Campus Lost & Found System',
      category: 'Desktop Application',
      description: 'A campus-focused desktop application designed to simplify reporting, discovering and recovering lost belongings through a centralized lost and found system.',
      stack: ['Java', 'Swing', 'SQLite', 'Maven'],
      features: [
        'User registration and authentication.',
        'Lost and found item reporting.',
        'Real-time search and category filtering.',
        'Item ownership and status management.',
        'Guest browsing.',
        'Persistent SQLite database storage.',
        'Secure password hashing using PBKDF2.',
      ],
      href: 'https://github.com/SUJAN-36/FindIt',
    },
  },
  {
    name: 'Evenza',
    type: 'Web app',
    description: 'Discover events, compare ticket prices and choose your seat in one place.',
    technologies: ['React', 'Flask', 'SQLite'],
    // Use the same candidates and slot size in the card and dialog to reuse the download.
    image: {
      src: evenza,
      srcSet: `${evenzaSmall} 1041w, ${evenza} 1919w`,
      sizes: '(min-width: 64rem) min(53.1875rem, 51.4vw), 100vw',
      width: 1919,
      height: 1036,
      alt: 'Evenza event search, filters and event listings with ticket prices',
    },
    caption: 'Event catalogue',
    overview: {
      title: 'Evenza — Event Booking System',
      category: 'Web Application',
      description: 'An event booking web application designed to simplify event discovery, ticket price comparison and seat selection in one place.',
      stack: ['React', 'Python Flask', 'SQLite'],
      features: [
        'Event discovery and browsing.',
        'Ticket price comparison.',
        'Interactive seat selection.',
        'Event ticket booking.',
      ],
      href: 'https://github.com/SUJAN-36/evenza',
    },
  },
]

export type Project = (typeof projects)[number]
