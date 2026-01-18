export type FilterData = {
  allergies: Record<string, boolean>;
  restrictionSelected: Record<string, boolean>;
  nutritionSelected: Record<string, boolean>;
  uncheckedAdditives: Record<string, boolean>;
};

export type UserFilter = {
  name: string;
  filter: FilterData;
};

export type FiltersState = {
  self: UserFilter;
  family: UserFilter;
};
