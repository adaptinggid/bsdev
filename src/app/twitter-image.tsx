import { OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Bitcoin Student Developers: learn Bitcoin, build what matters, contribute to open source.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage();
}
