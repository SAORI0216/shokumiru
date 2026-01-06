export type FilterData = {
  allergies: string[];
  restrictionSelected: string[];
  nutritionSelected: string[];
  uncheckedAdditives: string[];
};

export type UserFilter = {
  name: string;
  filter: FilterData;
};

export type FiltersState = {
  self: UserFilter;
  family: UserFilter;
};
