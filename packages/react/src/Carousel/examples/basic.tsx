/** Photos, one at a time. */
import { Carousel, Image } from "@parfait-ui/react";

export function OfficePhotos(props: { photos: { src: string; alt: string }[] }) {
  return (
    <Carousel
      aria-label="Photos of the office"
      items={props.photos.map((photo) => (
        <Image key={photo.src} {...photo} ratio="wide" />
      ))}
    />
  );
}
