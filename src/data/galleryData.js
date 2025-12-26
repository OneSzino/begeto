const TOTAL_IMAGES = 22;

export const galleryData = Array.from(
  { length: TOTAL_IMAGES },
  (_, index) => ({
    id: index + 1,
    src: `/${index + 1}.JPG`,
    title: `Photo ${index + 1}`,
  })
);
