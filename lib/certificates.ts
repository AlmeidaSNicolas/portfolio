// The first certificate is the one with its own station on the map.
export type Certificate = { title: string; issuer: string; date: string; url: string };

export const certificates: Certificate[] = [
  { title: "Claude Code in Action", issuer: "Anthropic Academy", date: "07/2026", url: "https://verify.skilljar.com/c/s9sp27m92vi3" },
];
