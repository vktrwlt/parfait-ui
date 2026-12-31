// No "use client" here: a server component can only read `Carousel.Item` if this file runs there too.
import { CarouselRoot, CarouselItem } from "./CarouselParts.js";

export const Carousel = Object.assign(CarouselRoot, { Item: CarouselItem });
