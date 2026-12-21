// 2026-12-21: Sri Lanka country guidance citation corrected. Previously cited as "KK and Others (Sri Lanka: Tamil) CG [2021] UKUT 00245"; the reported case is KK and RS (Sur place activities: risk) Sri Lanka CG [2021] UKUT 130 (IAC), promulgated 27 May 2021.
export type CpinRow = {
  country: string;
  topics: string;
};

export const cpinRows: CpinRow[] = [
  { country: "Bangladesh", topics: "Political parties; Religious minorities; LGBTQ+" },
  { country: "India", topics: "Sikh separatism; Muslims; LGBTQ+; Caste" },
  { country: "Sri Lanka", topics: "Tamils; LTTE; Human rights defenders" },
  { country: "Nepal", topics: "General background" },
  { country: "Bhutan", topics: "Limited coverage" },
];

export const countryGuidanceCases = [
  {
    citation: "KK and RS (Sur place activities: risk) Sri Lanka CG [2021] UKUT 130 (IAC)",
    summary:
      "Leading country guidance on Sri Lanka Tamil asylum claims. Establishes risk profiles including actual or imputed LTTE associations, diaspora activists, and those who have given evidence against the government.",
  },
];

export const cpinNote =
  "For Bangladesh, India, Nepal, and Bhutan, there is no current country guidance Upper Tribunal. Expert evidence is particularly valuable to supplement CPIN positions and provide profile-specific risk analysis.";
