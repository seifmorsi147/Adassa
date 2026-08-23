export enum CategoryIcon {
  SUN = 'fa-solid fa-sun',
  USER = 'fa-solid fa-user',
  MOUNTAIN = 'fa-solid fa-mountain-sun',
  SLIDERS = 'fa-solid fa-sliders',
  BOOK = 'fa-solid fa-book',
}

export interface CategoryHome {
  name: string;
  count: number;
  icon: CategoryIcon;
}
