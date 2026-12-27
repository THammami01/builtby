/** The size of the window that a page shows in, in pixels. */
export interface Size {
  width: number;
  height: number;
}

/** What's in the extension's menu, except for a size of your own. */
export const SIZES: Record<string, readonly Size[]> = {
  Computer: [
    { width: 2560, height: 1440 },
    { width: 1920, height: 1080 },
    { width: 1536, height: 864 },
    { width: 1440, height: 900 },
    { width: 1366, height: 768 },
    { width: 1280, height: 720 },
  ],
  Tablet: [
    { width: 1024, height: 768 },
    { width: 820, height: 1180 },
    { width: 768, height: 1024 },
  ],
  Phone: [
    { width: 440, height: 956 },
    { width: 412, height: 915 },
    { width: 402, height: 874 },
    { width: 390, height: 844 },
    { width: 360, height: 800 },
  ],
};

export const nameOf = ({ width, height }: Size) => `${width} × ${height}`;

/** The size with a name, or null for the full window. */
export const sizeOf = (name: string): Size | null =>
  Object.values(SIZES)
    .flat()
    .find((size) => nameOf(size) === name) ?? null;

export const isPhone = (size: Size | null) => size !== null && size.width <= 500;

/** Where a page of a size goes to be in sight as a whole: in the middle, and smaller if there's no room. */
export function placeIn(room: Size, size: Size): { scale: number; left: number; top: number } {
  const scale = Math.min(1, room.width / size.width, room.height / size.height);
  const middle = (all: number, part: number) => Math.round((all - part * scale) / 2);
  return { scale, left: middle(room.width, size.width), top: middle(room.height, size.height) };
}
