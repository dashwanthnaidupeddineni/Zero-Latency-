import { Course, Stat } from './types';

export const MOCK_COURSES: Course[] = [
  // Programming Languages
  {
    id: 'p1',
    title: 'Python for Absolute Beginners',
    category: 'Programming',
    level: 'Beginner',
    duration: '6 Weeks',
    students: 15400,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&q=80',
    instructor: 'Guido V.',
    price: 0
  },
  {
    id: 'p2',
    title: 'JavaScript: The Hard Parts',
    category: 'Web Dev',
    level: 'Advanced',
    duration: '8 Weeks',
    students: 12500,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&q=80',
    instructor: 'Will S.',
    price: 0
  },
  {
    id: 'p3',
    title: 'Java Masterclass 2024',
    category: 'Programming',
    level: 'Intermediate',
    duration: '12 Weeks',
    students: 8900,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80',
    instructor: 'Tim B.',
    price: 0
  },
  {
    id: 'p4',
    title: 'C++ for Game Development',
    category: 'Programming',
    level: 'Advanced',
    duration: '14 Weeks',
    students: 5600,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
    instructor: 'Bjarne S.',
    price: 0
  },
  {
    id: 'p5',
    title: 'Full Stack Web Development (HTML/CSS)',
    category: 'Web Dev',
    level: 'Beginner',
    duration: '10 Weeks',
    students: 22000,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80',
    instructor: 'Angela Y.',
    price: 0
  },
  {
    id: 'p6',
    title: 'Go Programming (Golang)',
    category: 'Programming',
    level: 'Intermediate',
    duration: '6 Weeks',
    students: 3400,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1623479322729-28b25c16b011?w=800&q=80',
    instructor: 'Rob P.',
    price: 0
  },
  {
    id: 'p7',
    title: 'Rust Fundamentals',
    category: 'Systems',
    level: 'Intermediate',
    duration: '8 Weeks',
    students: 2800,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    instructor: 'Graydon H.',
    price: 0
  },
  {
    id: 'p8',
    title: 'Swift for iOS Development',
    category: 'Mobile',
    level: 'Beginner',
    duration: '9 Weeks',
    students: 6700,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80',
    instructor: 'Chris L.',
    price: 0
  },
  {
    id: 'p9',
    title: 'Kotlin for Android',
    category: 'Mobile',
    level: 'Intermediate',
    duration: '8 Weeks',
    students: 5200,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?w=800&q=80',
    instructor: 'Jet B.',
    price: 0
  },
  {
    id: 'p10',
    title: 'PHP & MySQL for Dynamic Sites',
    category: 'Web Dev',
    level: 'Intermediate',
    duration: '7 Weeks',
    students: 4100,
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1599507593499-a3f7d7d97663?w=800&q=80',
    instructor: 'Rasmus L.',
    price: 0
  },
  {
    id: 'p11',
    title: 'Ruby on Rails Bootcamp',
    category: 'Web Dev',
    level: 'Beginner',
    duration: '12 Weeks',
    students: 3100,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=80',
    instructor: 'David H.',
    price: 0
  },
  {
    id: 'p12',
    title: 'TypeScript Essentials',
    category: 'Web Dev',
    level: 'Intermediate',
    duration: '4 Weeks',
    students: 8200,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&q=80',
    instructor: 'Anders H.',
    price: 0
  },
  {
    id: 'p13',
    title: 'C# and .NET Framework',
    category: 'Programming',
    level: 'Intermediate',
    duration: '10 Weeks',
    students: 6500,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?w=800&q=80',
    instructor: 'Mads T.',
    price: 0
  },
  {
    id: 'p14',
    title: 'SQL & Database Design',
    category: 'Data Science',
    level: 'Beginner',
    duration: '5 Weeks',
    students: 11000,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&q=80',
    instructor: 'Don C.',
    price: 0
  },
  {
    id: 'p15',
    title: 'R Programming for Statistics',
    category: 'Data Science',
    level: 'Advanced',
    duration: '8 Weeks',
    students: 3900,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    instructor: 'Ross I.',
    price: 0
  },
  // Retaining some original varied courses, now free
  {
    id: '1',
    title: 'Advanced Algebra & Functions',
    category: 'Math',
    level: 'Intermediate',
    duration: '8 Weeks',
    students: 1240,
    rating: 4.8,
    image: 'https://picsum.photos/800/600?random=1',
    instructor: 'Dr. Sarah Smith',
    price: 0
  },
  {
    id: '2',
    title: 'Introduction to Biology',
    category: 'Science',
    level: 'Beginner',
    duration: '12 Weeks',
    students: 3500,
    rating: 4.9,
    image: 'https://picsum.photos/800/600?random=2',
    instructor: 'Prof. James Wilson',
    price: 0
  },
  {
    id: '5',
    title: 'Digital Marketing Basics',
    category: 'Business',
    level: 'Beginner',
    duration: '4 Weeks',
    students: 5400,
    rating: 4.5,
    image: 'https://picsum.photos/800/600?random=5',
    instructor: 'Alice Green',
    price: 0
  }
];

export const MOCK_STATS: Stat[] = [
  { label: 'Courses in Progress', value: 3, change: '+1 this week', positive: true },
  { label: 'Hours Code', value: 128, change: '+12% vs last month', positive: true },
  { label: 'Certificates', value: 5, change: 'No change', positive: false },
  { label: 'Avg. Quiz Score', value: '92%', change: '+2%', positive: true },
];

export const CHART_DATA_ACTIVITY = [
  { name: 'Mon', hours: 3.5 },
  { name: 'Tue', hours: 5.0 },
  { name: 'Wed', hours: 2.5 },
  { name: 'Thu', hours: 6.0 },
  { name: 'Fri', hours: 4.5 },
  { name: 'Sat', hours: 7.0 },
  { name: 'Sun', hours: 3.0 },
];

export const CHART_DATA_SUBJECTS = [
  { name: 'Programming', value: 45 },
  { name: 'Web Dev', value: 25 },
  { name: 'Data Sci', value: 15 },
  { name: 'Mobile', value: 15 },
];
