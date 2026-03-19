export const mockPet = {
  id: 'p1',
  name: 'Max',
  breed: 'Golden Retriever',
  age: '3 years',
  weight: '28 kg',
  vaccinationStatus: 'Full',
  lastCheckup: 'Jan 15, 2026',
  imageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=600&auto=format&fit=crop',
  healthSummary: {
    activity: 'High',
    mood: 'Happy',
    lastFed: '2 hours ago',
  }
};

export const mockHealthLogs = [
  { id: 1, date: '2026-03-19', type: 'Food', notes: 'Full portion of premium kibble. Very energetic after.' },
  { id: 2, date: '2026-03-19', type: 'Activity', notes: '45-minute jog in Central Park. Met a new friend!' },
  { id: 3, date: '2026-03-18', type: 'Mood', notes: 'Took a long nap. Seemed very relaxed.' },
  { id: 4, date: '2026-03-18', type: 'Food', notes: 'Dinner with chicken and rice mix.' },
];

export const mockCommunityPosts = [
  {
    id: 1,
    author: 'Sarah Jenkins',
    authorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop',
    petName: 'Bella',
    content: 'Just had an amazing time at the dog park! Bella made so many new friends today. 🐾',
    imageUrl: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?q=80&w=600&auto=format&fit=crop',
    likes: 42,
    comments: 8,
    time: '2 hours ago'
  },
  {
    id: 2,
    author: 'Mike Ross',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop',
    petName: 'Rocky',
    content: 'Can anyone recommend a good groomer near downtown? Rocky is looking a bit scruffy.',
    imageUrl: null,
    likes: 12,
    comments: 15,
    time: '5 hours ago'
  }
];

export const mockServices = [
  {
    id: 1,
    category: 'veterinary',
    name: 'City Pet Hospital',
    address: '123 Main St, Downtown',
    rating: 4.8,
    distance: '1.2 miles',
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 2,
    category: 'grooming',
    name: 'Suds & Furs',
    address: '456 Oak Ave',
    rating: 4.9,
    distance: '2.5 miles'
  },
  {
    id: 3,
    category: 'boarding',
    name: 'Nature Paws Resort',
    address: '789 Pine Ln',
    rating: 4.7,
    distance: '5.0 miles'
  }
];
