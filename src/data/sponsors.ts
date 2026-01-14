import { Sponsor } from '../types';

export const sponsors: Sponsor[] = [
    {
        id: 's1',
        name: 'TechForce Gaming',
        logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200',
        industry: 'Gaming Hardware',
        website: 'https://techforce.gg',
        activeDeals: 8,
        sponsoredPlayers: ['p1', 'p2', 'p4', 'p7', 'p10'],
        sponsoredTeams: ['t1', 't3'],
    },
    {
        id: 's2',
        name: 'Energy Rush',
        logo: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=200',
        industry: 'Energy Drinks',
        website: 'https://energyrush.com',
        activeDeals: 6,
        sponsoredPlayers: ['p1', 'p3', 'p5', 'p8'],
        sponsoredTeams: ['t1', 't2', 't5'],
    },
    {
        id: 's3',
        name: 'StreamPro',
        logo: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=200',
        industry: 'Streaming Platform',
        website: 'https://streampro.tv',
        activeDeals: 5,
        sponsoredPlayers: ['p3', 'p4', 'p6', 'p9'],
        sponsoredTeams: ['t1', 't4'],
    },
    {
        id: 's4',
        name: 'GearUp Apparel',
        logo: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200',
        industry: 'Apparel',
        website: 'https://gearup.com',
        activeDeals: 4,
        sponsoredPlayers: ['p6', 'p7'],
        sponsoredTeams: ['t2', 't4'],
    },
    {
        id: 's5',
        name: 'CryptoVerse',
        logo: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=200',
        industry: 'Cryptocurrency',
        website: 'https://cryptoverse.io',
        activeDeals: 3,
        sponsoredPlayers: ['p8', 'p10'],
        sponsoredTeams: ['t3', 't5'],
    },
];

export default sponsors;
