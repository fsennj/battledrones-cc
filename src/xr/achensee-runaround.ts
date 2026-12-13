// Distances in the local coordinates of the rolling stock, relative to the
// midpoint between the parked coaches. Positive is towards the lake.
export const sidingPoints = 5.4;
export const shuntLimit = 6.2;
const sidingSeparation = 1.16;

function smooth(t: number) {
  t = Math.max(0, Math.min(1, t));
  return t * t * (3 - 2 * t);
}

/** The loop is on the opposite side of the train from the platform. */
export function sidingOffset(offset: number) {
  return -sidingSeparation * smooth((sidingPoints - Math.abs(offset)) / 2.9);
}

export function coupledOffset(lakeEnd: boolean, spacing: number) {
  // The lakeside coach carries a short projecting luggage rack.
  return lakeEnd ? 1.5 * spacing + .12 : -1.5 * spacing;
}

/** Draw clear of the first points, reverse on the passing track, then back onto the coaches. */
export function runaroundPose(progress: number, fromLakeEnd: boolean, spacing: number) {
  const sign = fromLakeEnd ? -1 : 1;
  if (progress < .23) {
    const start = coupledOffset(fromLakeEnd, spacing);
    return { offset: start + (-sign * shuntLimit - start) * smooth((progress - .045) / .185), siding: false };
  }
  if (progress < .77) {
    const offset = -shuntLimit + 2 * shuntLimit * smooth((progress - .26) / .48);
    return { offset: sign * offset, siding: true };
  }
  const end = coupledOffset(!fromLakeEnd, spacing);
  return { offset: sign * shuntLimit + (end - sign * shuntLimit) * smooth((progress - .77) / .185), siding: false };
}
