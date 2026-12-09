// X / Twitter card — same artwork as the OG image, declared locally so Next 16
// can statically read the segment config (no re-exports allowed).

import OpengraphImage, {
  size as ogSize,
  contentType as ogContentType,
  alt as ogAlt,
} from "./opengraph-image";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = ogAlt;

export default function TwitterImage() {
  return OpengraphImage();
}
