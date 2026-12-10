export interface CampusOption {
  name: string;
  short: string;
  state: string;
}

export const ALL_CAMPUSES = "All Campuses";

export const CAMPUSES: CampusOption[] = [
  { name: ALL_CAMPUSES, short: "All Campuses", state: "" },
  { name: "University of Lagos", short: "UNILAG", state: "Lagos" },
  { name: "Obafemi Awolowo University", short: "OAU", state: "Osun" },
  { name: "University of Ibadan", short: "UI", state: "Oyo" },
  { name: "Ahmadu Bello University", short: "ABU", state: "Kaduna" },
  { name: "University of Nigeria", short: "UNN", state: "Enugu" },
  { name: "University of Benin", short: "UNIBEN", state: "Edo" },
  { name: "University of Ilorin", short: "UNILORIN", state: "Kwara" },
  { name: "Covenant University", short: "CU", state: "Ogun" },
  { name: "Federal University of Technology, Akure", short: "FUTA", state: "Ondo" },
];

export function getCampus(name: string): CampusOption {
  return CAMPUSES.find((campus) => campus.name === name) ?? CAMPUSES[0];
}
