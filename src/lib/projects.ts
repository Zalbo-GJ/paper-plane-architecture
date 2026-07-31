export type Project = {
  slug: string;
  title: string;
  sector: string;
  image: string;
  imageAlt: string;
};

export const projects: Project[] = [
  {
    slug: "morgan-county-tennis-complex",
    title: "Morgan County Tennis Complex",
    sector: "Education · Athletics",
    image:
      "https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=1600&q=88",
    imageAlt: "Contemporary education building",
  },
  {
    slug: "dutchess-community-college",
    title: "Dutchess Community College",
    sector: "Higher Education",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=88",
    imageAlt: "Modern institutional interior",
  },
  {
    slug: "trousdale-field-house",
    title: "Trousdale Field House",
    sector: "Athletics",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=88",
    imageAlt: "Contemporary office and institutional space",
  },
];
