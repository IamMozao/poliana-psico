import { site } from './config';

export interface Photo {
  src: string;
  file: string;
  caption: string;
}

const files = import.meta.glob<string>('./assets/galeria/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  query: '?url',
  import: 'default',
});

function captionFromFile(file: string) {
  const words = file
    .replace(/\.[^.]+$/, '')
    .replace(/^\d+[\s._-]*/, '')
    .replace(/[_-]+/g, ' ')
    .trim();
  return words ? words[0].toUpperCase() + words.slice(1) : 'Foto do consultório';
}

export const photos: Photo[] = Object.entries(files)
  .map(([path, src]) => {
    const file = path.split('/').pop() ?? path;
    const captions: Record<string, string> = site.gallery.captions;
    return { src, file, caption: captions[file] ?? captionFromFile(file) };
  })
  .sort((a, b) => a.file.localeCompare(b.file, 'pt-BR', { numeric: true }));

export const hasPhotos = photos.length > 0;
