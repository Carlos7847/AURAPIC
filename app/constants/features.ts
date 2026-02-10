/**
 * Landing page feature cards data
 * Used by components/landing/Features.vue
 */

export interface BaseFeature {
  type: string;
  title: string;
  tag?: string;
  description?: string;
  image?: string;
}

export interface ImageBottomFeature extends BaseFeature {
  type: "image-bottom";
  tag: string;
  description: string;
  image: string;
}

export interface ImageFullFeature extends BaseFeature {
  type: "image-full";
  image: string;
  tag?: string;
}

export interface HighlightFeature extends BaseFeature {
  type: "highlight";
  description: string;
  stats: Array<{ value: string; label: string }>;
}

export interface TextFeature extends BaseFeature {
  type: "text";
  tag: string;
  description: string;
  chips: string[];
}

export interface ImageTopFeature extends BaseFeature {
  type: "image-top";
  tag: string;
  description: string;
  image: string;
}

export type Feature =
  | ImageBottomFeature
  | ImageFullFeature
  | HighlightFeature
  | TextFeature
  | ImageTopFeature;

export const LANDING_FEATURES: readonly [
  ImageBottomFeature,
  ImageFullFeature,
  HighlightFeature,
  TextFeature,
  ImageFullFeature,
  ImageTopFeature,
] = [
  {
    type: "image-bottom",
    tag: "ISOLATION",
    title: "SMART ISOLATION",
    description:
      "Automatic background removal with sub-pixel precision for complex edges and transparent materials.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDRJ2Gm9JNH_Fo6cuC6Q9gJq_kflKtFxmBlBa2bmrGlZGgxMc4d_y8p82eawdfhZbQlDQPnqxFC5Ba28xvZbvDpeXqBnFIzqC6y2ZPmkdx9ySg7F2pnh6-5D_bZ43yaF0gz3QX4MrlS78pj-J9lt_C3kBLh3dntCGD28GNG5ccYytcqEme5aW-mxK4RBkAdTv5yX01Ugxn88TTTho-HkHxdEJCPio1gckpHzg-Jh6nSoz_xf8OD6ykNulrJm0ePNeNE6TVJWy8rjSg",
  },
  {
    type: "image-full",
    tag: "RELIGHTING",
    title: "VIRTUAL STUDIO",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAsnnz-HrEzKgf-t5dG4EKH6d1qQR4rSzu49j84kwa0AE--5tAk_AoWJX0Uy8aDhyN6KdYQ5Eu8neKlkscwEIH3IS4_2f5V4MGP9EkGr02ROPLvlwdHTRdzf__UVaMQFTIyveTQFBqyvfa1Ag-8PaE482fJQyhqGV4DkbfidoHOwyW-wu8427DwZCKnskDTnSxw0nk3Tc1Ze0FIqnvesNNZWune1i7z1_6aFZQ_1bjZb4W0y7BdVgx66d-vVcQv94SW2IQ2GJ5fQqA",
  },
  {
    type: "highlight",
    title: "INDUSTRIAL PERFORMANCE",
    description:
      "Built for high-volume e-commerce pipelines. Process thousands of SKUs in minutes not days.",
    stats: [
      { value: "4K", label: "RESOLUTION" },
      { value: "<2s", label: "LATENCY" },
    ],
  },
  {
    type: "text",
    tag: "NEURAL MATERIALS",
    title: "SURFACE & TEXTURE",
    description:
      "Accurate reflection mapping for metals, glass, and organic liquids using ray-tracing logic.",
    chips: ["METALS", "GLASS", "FABRICS"],
  },
  {
    type: "image-full",
    title: "SCENE GENERATION",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD6torVh_t42-qoEVFy5yTC5T4vUb4Ko5OV94YSK4HYUkN8ajm9EJD81X56-DZFG6PKbbuORLamVNIiJ26Sla37-Jm991RPs7scxGfSotMs11CprtGhP0apvKbIvGGa_xA-MfzK6o9z80i9GqkOK0WjvMJgeAS3QJ7zCd5eM6eC0qSKPOkZmkslTOK_GGr8dknaRkFB7LduUqQ9w_3cJj8_sL70C7T8Tr2Qu0osWcnYcrATH2jGCI6ZOtQDIaZKBfU9dtjzpHTtg-8",
  },
  {
    type: "image-top",
    tag: "PHYSICS ENGINE",
    title: "CONTACT SHADOWS",
    description: "Realistic grounding of objects in generated 3D space.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBZ8phFWuNmSXDAkBG48En4MyJpQu8DiQ9vXgBqUBrA2cMYvS2sKD1kOCRG4OxokZXGs2CINQaDLL8Rzf_PrNX7yC1XjFZrPn6fm4haAHyQgXD93tHvlkJbPy2jzi07OxaZL9zWuMyaCVKlIjnNcg7hEciBeIMfiJ4hs24Z3QkmdM-tJqyMySBrTpOJxjHezCtO2igeVc0b-d5hbU1KYkJfkSKuy25TD51azGOumkHERY79E7cqbd8RWmEKTKpj_Lt_dnLWBATi9Ko",
  },
] as const;
