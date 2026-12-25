import type { ComponentProps } from 'react';

// In production the static HTML already contains the photos as data URLs.
const useSourceImages = import.meta.env.DEV || import.meta.env.SSR;
const photos = new Map<string, string>();
if (!useSourceImages) {
  for (const image of document.querySelectorAll<HTMLImageElement>('#root img[data-photo]')) {
    photos.set(image.dataset.photo!, image.src);
  }
}

type PhotoProps = Omit<ComponentProps<'img'>, 'src' | 'alt'> & { name: string };

export function Photo({ name, ...attributes }: PhotoProps) {
  const src = useSourceImages ? `/src/assets/images/${name}.webp` : photos.get(name);
  return <img {...attributes} data-photo={name} src={src} alt="" />;
}