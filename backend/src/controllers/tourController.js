const FLOORS = [
  { id: 'underground', level: -1, name: 'Hypogeum (Underground)', viewpointCount: 6 },
  { id: 'level_1', level: 1, name: 'Level 1 (Arena & Ground)', viewpointCount: 10 },
  { id: 'level_2', level: 2, name: 'Level 2 (Middle Cavea & Museum)', viewpointCount: 8 },
  { id: 'level_3', level: 3, name: 'Level 3 (Belvedere & Upper Ring)', viewpointCount: 5 },
];

export const getFloors = (req, res) => {
  res.status(200).json({
    success: true,
    data: FLOORS,
  });
};

export const getTourOverview = (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      site: 'Colosseum (Flavian Amphitheatre)',
      location: {
        latitude: 41.89021,
        longitude: 12.492231,
        city: 'Rome',
        country: 'Italy',
      },
      supportedLanguages: ['en', 'it', 'es', 'fr', 'de'],
      totalFloors: FLOORS.length,
      packageVersion: '1.0.0',
    },
  });
};
