// Six keepers; each leaves two signature kinds of change behind.
export const KEEPERS = [
  { id: 'marta', name: 'Marta Paint', role: 'sign painter', signature: ['colour', 'pattern'], hat: '#e8483f' },
  { id: 'fen', name: 'Fen Ferry', role: 'ferryman', signature: ['moved', 'missing'], hat: '#2563eb' },
  { id: 'pip', name: 'Pip Gull', role: 'gull keeper', signature: ['count', 'size'], hat: '#f59e0b' },
  { id: 'rosa', name: 'Rosa Rope', role: 'rigger', signature: ['colour', 'moved'], hat: '#0e8a7b' },
  { id: 'bram', name: 'Bram Crane', role: 'crane driver', signature: ['pattern', 'missing'], hat: '#ea580c' },
  { id: 'nina', name: 'Nina Net', role: 'net mender', signature: ['size', 'count'], hat: '#db2777' },
];
export function keeperById(id) { return KEEPERS.find((k) => k.id === id) || KEEPERS[0]; }
export function signatureText(keeper) { return keeper.signature.map((s) => s.toUpperCase()).join(' + '); }
