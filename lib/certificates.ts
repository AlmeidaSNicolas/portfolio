// One entry per certificate. Without a url the card is shown as pending.
export type Certificate = { title: string; issuer: string; year: string; url: string };

export const certificates: Certificate[] = [{ title: "Claude Code in Action", issuer: "Anthropic", year: "2026", url: "https://verify.skilljar.com/c/s9sp27m92vi3" }];
