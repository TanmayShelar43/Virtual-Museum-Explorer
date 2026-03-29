export const paintingsData = [
  {
    id: 1,
    title: "Mona Lisa",
    artist: "Leonardo da Vinci",
    price: "$850,000,000",
    description: "The most famous portrait in the world, known for its enigmatic expression.",
    url: "/assets/monalisa.jpg", // Local asset path
    position: [0, 3, -11.5], // Back wall center
    rotation: [0, 0, 0]
  },
  {
    id: 2,
    title: "The Starry Night",
    artist: "Vincent van Gogh",
    price: "$100,000,000",
    description: "A masterpiece depicting the view from Van Gogh's asylum room at night.",
    url: "/assets/starry-night.jpg", // Local asset path
    position: [-7.5, 3, -5], // Left wall
    rotation: [0, Math.PI / 2, 0]
  },
  {
    id: 3,
    title: "Persistence of Memory",
    artist: "Salvador Dalí",
    price: "$50,000,000",
    description: "The famous surrealist work featuring melting clocks.",
    url: "/assets/persistence.jpg", // Local asset path
    position: [-7.5, 3, 5], // Left wall further down
    rotation: [0, Math.PI / 2, 0]
  },
  {
    id: 4,
    title: "Girl with a Pearl Earring",
    artist: "Johannes Vermeer",
    price: "$30,000,000",
    description: "Often referred to as the 'Mona Lisa of the North'.",
    url: "/assets/pearl-earring.jpg", // Local asset path
    position: [7.5, 3, 0], // Right wall
    rotation: [0, -Math.PI / 2, 0]
  }
];