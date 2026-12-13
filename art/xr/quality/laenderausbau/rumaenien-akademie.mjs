import {TorusGeometry} from "three";

const plaster = 0xdcd7c9, brick = 0xa15e42, sill = 0xc2bbae, base = 0x817e73;

// Exterior study of the historical photograph. The side and rear elevations are interpretive.
export function academy(f) {
  const width = 40, depth = 17, height = 19, pitch = 3.65, front = -depth / 2;
  f.box(0, height / 2, 0, width, height, depth, plaster);
  f.box(0, .52, 0, width + .12, 1.04, depth + .12, base);
  f.box(0, height + .08, 0, width + .20, .16, depth + .22, sill);
  f.box(16.85, height / 2, front - .12, 6.3, height, .24, brick);
  f.box(20.02, height / 2, front + 1.48, .18, height, 3.18, brick);
  for (let bay = 0; bay < 9; bay++) {
    const x = 11.85 - bay * pitch;
    f.box(x, 2.42, front - .08, 3.12, 2.54, .20, "glass");
    for (let level = 0; level < 4; level++) {
      const y = 6.48 + level * 3.46;
      f.box(x, y, front - .10, 3.12, 2.99, .23, 0x856e59);
      f.box(x, y + .29, front - .24, 2.54, 1.67, .10, "glass");
      for (const offset of [-.45, .44]) f.box(x + offset, y + .29, front - .30, .065, 1.67, .085, plaster);
      f.box(x, y + 1.33, front - .32, 3.19, .42, .44, sill);
    }
    f.box(x + 1.70, 11.50, front - .25, .22, 14.86, .36, plaster);
  }
  for (const side of [-1, 1]) for (let bay = 0; bay < 4; bay++) {
    const z = -4.45 + 3.13 * bay;
    for (let level = 0; level < 5; level++) {
      const y = 2.7 + level * 3.46;
      f.box(side * 20.03, y, z, .13, 1.70, 2.36, "glass");
      f.box(side * 20.1, y, z, .08, 1.70, .085, plaster);
    }
  }
  for (let bay = 0; bay < 11; bay++) for (let level = 0; level < 5; level++) {
    f.box(-17.4 + 3.49 * bay, 2.68 + level * 3.46, depth / 2 + .035, 2.42, 1.74, .09, "glass");
  }
  for (let step = 0; step < 5; step++) f.box(6.58, (step + 1) * .095, front - 3.10 + step * .31, 13.2, (step + 1) * .19, .46, sill);
  f.box(6.58, .49, front - .95, 13.2, .98, 2.02, sill);
  for (let i = 0; i < 4; i++) {
    const x = 12.26 - i * 3.68;
    f.box(x, 2.50, front - 1.68, .33, 3.1, .40, plaster);
  }
  f.box(6.58, 4.25, front - 1.17, 14.05, .57, 2.79, plaster);
  // Brass helm on the brick bay, visible beside the portico in the reference.
  const cx = 16.9, cy = 2.77, cz = front - .36;
  f.part(new TorusGeometry(.86, .072, 6, 24), 0xb18b52, cx, cy, cz);
  for (let i = 0; i < 8; i++) {
    const angle = i * Math.PI / 4;
    f.rod([cx, cy, cz], [cx + 1.14 * Math.cos(angle), cy + 1.14 * Math.sin(angle), cz], .046, 0xad8550);
  }
  f.egg(cx, cy, cz, .30, .30, .16, 0xbd9d5f);
  f.egg(cx, 14.92, cz, 1.32, 1.62, .12, 0x53594e);
}
