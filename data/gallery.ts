export type GalleryImage = {
  src: string;
  alt: string;
};

export type GalleryYear = {
  year: number;
  images: GalleryImage[];
};

export const galleryByYear: GalleryYear[] = [
  {
    year: 2025,
    images: [
      {
        src: "/images/gallery/2025/race-01.jpg",
        alt: "Hill climb – 2025",
      },
      {
        src: "/images/gallery/2025/race-02.jpg",
        alt: "Finish line – 2025",
      },
      {
        src: "/images/gallery/2025/race-03.jpg",
        alt: "Finish line – 2025",
      },
      {
        src: "/images/gallery/2025/race-04.jpg",
        alt: "Finish line – 2025",
      },
      {
        src: "/images/gallery/2025/race-05.jpg",
        alt: "Finish line – 2025",
      },
      {
        src: "/images/gallery/2025/race-06.jpg",
        alt: "Finish line – 2025",
      },
    ],
  },
  {
    year: 2024,
    images: [
      {
        src: "/images/gallery/2024/race-01.jpg",
        alt: "Peloton riding through town – 2024",
      },
    ],
  },
  {
    year: 2023,
    images: [
      {
        src: "/images/gallery/2023/race-01.jpg",
        alt: "Race start – 2023",
      },
    ],
  },
];