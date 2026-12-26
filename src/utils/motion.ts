export function interpolateFrames(frames: [number, number][], percent: number): number {
  for (let i = 1; i < frames.length; i++) {
    if (percent <= frames[i][0]) {
      const [x, a] = frames[i - 1];
      const [y, b] = frames[i];
      return a + (b - a) * Math.max(0, (percent - x) / (y - x));
    }
  }
  return frames[frames.length - 1][1];
}
