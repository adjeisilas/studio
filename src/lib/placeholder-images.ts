import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export const PlaceHolderImages: ImagePlaceholder[] = data.placeholderImages;

const imageMap = new Map(PlaceHolderImages.map(img => [img.id, img]));

const fallbackImage: ImagePlaceholder = {
    id: 'fallback',
    description: 'A fallback placeholder image',
    imageUrl: 'https://picsum.photos/seed/fallback/600/400',
    imageHint: 'placeholder'
};

export function getPlaceholderImage(id: string): ImagePlaceholder {
    return imageMap.get(id) || fallbackImage;
}
