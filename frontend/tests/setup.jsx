import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

// jsdom has no canvas; GrainField already tolerates a null context
if (typeof HTMLCanvasElement !== 'undefined') HTMLCanvasElement.prototype.getContext = () => null;

// next/image needs the Next runtime; a plain img keeps src and alt observable
vi.mock('next/image', () => ({
  default: ({ src, alt, width, height, className, sizes }) => (
    <img src={typeof src === 'string' ? src : src.src} alt={alt} width={width} height={height} className={className} sizes={sizes} />
  ),
}));
