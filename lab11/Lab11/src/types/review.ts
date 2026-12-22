// The review model from docs/model.md: the form on details.html.

export const RATINGS = [1, 2, 3, 4, 5] as const;

export type Rating = (typeof RATINGS)[number];

export interface Review {
  readonly bookId: string;
  name: string | null;
  email: string;
  phone: string | null;
  rating: Rating;
  format: string | null;
  comment: string | null;
  recommend: boolean;
  consent: boolean;
}
