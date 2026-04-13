export interface TagProfile {
  dark: number;
  light: number;
  young: number;
  mature: number;
  floral: number;
  woody: number;
  oriental: number;
  fresh: number;
  intense: number;
  subtle: number;
  masculine: number;
  feminine: number;
  unisex: number;
  casual: number;
  formal: number;
  evening: number;
  sport: number;
  warm: number;
  cold: number;
  sweet: number;
  dry: number;
  smoky: number;
  clean: number;
  green: number;
  aquatic: number;
  budget: number;
  mid: number;
  premium: number;
  niche: number;
  spring: number;
  summer: number;
  autumn: number;
  winter: number;
}

export const emptyProfile = (): TagProfile => ({
  dark: 0, light: 0, young: 0, mature: 0,
  floral: 0, woody: 0, oriental: 0, fresh: 0,
  intense: 0, subtle: 0, masculine: 0, feminine: 0,
  unisex: 0, casual: 0, formal: 0, evening: 0,
  sport: 0, warm: 0, cold: 0, sweet: 0,
  dry: 0, smoky: 0, clean: 0, green: 0,
  aquatic: 0, budget: 0, mid: 0, premium: 0,
  niche: 0, spring: 0, summer: 0, autumn: 0, winter: 0,
});
