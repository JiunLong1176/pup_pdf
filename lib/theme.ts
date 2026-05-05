export const lightTheme = {
  bg: '#FAF4EA',
  card: '#FFFCF6',
  cardEdge: '#E8DCC4',
  ink: '#3A2E22',
  inkDim: '#8B6F47',
  caramel: '#D4A574',
  cream: '#FAF4EA',
  accentBg: '#F4E7D2',
  dropBg: '#FFFCF6',
} as const;

export const darkTheme = {
  bg: '#1F1A14',
  card: '#2A2218',
  cardEdge: '#3A2E22',
  ink: '#F4E7D2',
  inkDim: '#B8A88E',
  caramel: '#E0B584',
  cream: '#3A2E22',
  accentBg: '#3A2E22',
  dropBg: '#231C14',
} as const;

export type Theme = typeof lightTheme;
