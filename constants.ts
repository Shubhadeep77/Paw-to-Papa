
import type { DogPost, Pupdate } from './types.ts';
import { UrgencyLevel } from './types.ts';

export const URGENCY_COLORS: { [key in UrgencyLevel]: string } = {
  [UrgencyLevel.None]: 'border-green-500 bg-green-100 text-green-800',
  [UrgencyLevel.UrgentInjury]: 'border-red-500 bg-red-100 text-red-800',
  [UrgencyLevel.SickDistressed]: 'border-yellow-500 bg-yellow-100 text-yellow-800',
  [UrgencyLevel.Abandoned]: 'border-purple-500 bg-purple-100 text-purple-800',
};

export const MOCK_DOG_POSTS: DogPost[] = [
  {
    id: '1',
    reporterName: 'Aarav Sharma',
    photos: ['https://picsum.photos/id/237/800/600', 'https://picsum.photos/id/1025/800/600'],
    description: 'Friendly male indie, seems lost. Very calm and good with people. Has a small cut on his left ear but otherwise seems healthy.',
    age: 18,
    size: 'medium',
    behavior: 'Friendly, Calm',
    medicalInfo: 'Minor cut on left ear. Not sterilized.',
    urgency: UrgencyLevel.None,
    location: { lat: 28.6139, lng: 77.2090, address: 'Connaught Place, New Delhi' },
    timestamp: Date.now() - 1000 * 60 * 60 * 2,
  },
  {
    id: '2',
    reporterName: 'Priya Patel',
    photos: ['https://picsum.photos/id/1062/800/600'],
    description: 'Found this puppy hiding under a car. Looks very scared and is limping. Needs immediate medical attention.',
    age: 3,
    size: 'small',
    behavior: 'Scared, Limping',
    medicalInfo: 'Suspected leg fracture.',
    urgency: UrgencyLevel.UrgentInjury,
    location: { lat: 19.0760, lng: 72.8777, address: 'Bandra, Mumbai' },
    timestamp: Date.now() - 1000 * 60 * 30,
  },
  {
    id: '3',
    reporterName: 'Rohan Kumar',
    photos: ['https://picsum.photos/id/54/800/600'],
    description: 'This dog has been lying in the same spot for hours. Not eating or drinking. Seems very weak and sick.',
    age: 36,
    size: 'medium',
    behavior: 'Lethargic, Weak',
    medicalInfo: 'High fever suspected. Refusing food.',
    urgency: UrgencyLevel.SickDistressed,
    location: { lat: 12.9716, lng: 77.5946, address: 'Koramangala, Bengaluru' },
    timestamp: Date.now() - 1000 * 60 * 60 * 5,
  },
];

export const MOCK_PUPDATES: Pupdate[] = [
    {
        id: 'p1',
        dogName: 'Buddy',
        beforePhoto: 'https://picsum.photos/seed/buddybefore/400/400',
        afterPhoto: 'https://picsum.photos/seed/buddyafter/400/400',
        story: 'From a scared pup on the streets of Delhi to a happy, healthy boy in his forever home! Buddy loves his new family and his squeaky toys.'
    },
    {
        id: 'p2',
        dogName: 'Lucy',
        beforePhoto: 'https://picsum.photos/seed/lucybefore/400/400',
        afterPhoto: 'https://picsum.photos/seed/lucyafter/400/400',
        story: 'Lucy was found with a severe skin infection. After months of care from an NGO, she was adopted and now spends her days sunbathing in a lovely garden.'
    }
];