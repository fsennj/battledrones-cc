import type { Language } from "./achensee-text";
import { achenseeText } from "./achensee-text";

// Operator timetable, 04 July–30 August 2026. Chainage is in kilometres from Jenbach.
// Sources and the choice of a single connected train diagram are in tools/tirol/ACHENSEE-FAHRPLAN.md.
export const ACHENSEE_RAIL_STATIONS = [
  { name: "Jenbach", km: 0 }, { name: "Burgeck", km: 1.395 }, { name: "Eben", km: 3.665 },
  { name: "Maurach", km: 4.823 }, { name: "Maurach Mitte", km: 5.320 }, { name: "Seespitz", km: 6.760 },
] as const;
const km = ACHENSEE_RAIL_STATIONS.map(stop => stop.km);
const call = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));

// One rendered consist. Station order is explicit for both directions and for the short turns at Eben.
const day = [
  [0, 1, "10:06 10:13 10:41 10:44 10:46 10:56"],
  [5, -1, "11:11 11:21 11:24 11:28 11:46 11:53"],
  [0, 1, "12:13 12:20 12:48 12:51 12:55 13:05"],
  [5, -1, "13:20 13:30 13:35 13:40"],
  [2, 1, "13:55 14:00 14:05 14:15"],
  [5, -1, "15:35 15:45 15:50 15:55"],
  [2, 1, "16:10 16:15 16:20 16:30"],
  [5, -1, "16:45 16:53 16:56 17:00 17:18 17:27"],
] as const;
const trips = day.map(([start, direction, times]) => times.split(" ").map((time, i) => ({
  time, minute: call(time), station: start + direction * i,
})));
export const firstJenbachAscent = trips[0]!;
export const firstJenbachReturn = trips[1]!;
// Departures on opposite ends of the same rack section for the two close-up views.
export const firstRackAscent = trips[0]![1]!;
export const firstRackDescent = trips[1]![3]!;

// The public timetable gives one time at Eben. The four-minute shunt and the minute
// to alight at Seespitz are simulation allowances, not published shunting times.
const runaroundMinutes = 4;
const shunts = trips.filter(stops => stops.at(-1)!.station === 5).flatMap(stops => {
  const ebenDeparture = stops.find(call => call.station === 2)!.minute;
  const lakeArrival = stops.at(-1)!.minute;
  return [
    { station: "Eben" as const, start: ebenDeparture - runaroundMinutes, lakeEndAfter: true },
    { station: "Seespitz" as const, start: lakeArrival + 1, lakeEndAfter: false },
  ];
});
export const firstEbenRunaroundMinute = shunts[0]!.start;
export const firstSeespitzRunaroundMinute = shunts.find(shunt => shunt.station === "Seespitz")!.start;

/** The engines run around without being turned. The valley-facing end leads every return to Jenbach. */
export function achenseeMarshallingAt(minute: number) {
  let lakeEnd = false;
  for (const shunt of shunts) {
    if (minute < shunt.start) break;
    const progress = (minute - shunt.start) / runaroundMinutes;
    if (progress < 1) return { operation: shunt.station, lakeEnd, progress };
    lakeEnd = shunt.lakeEndAfter;
  }
  return { operation: null, lakeEnd, progress: 0 };
}

const speedFormats = {
  de: new Intl.NumberFormat("de-AT", { maximumFractionDigits: 1, minimumFractionDigits: 1 }),
  en: new Intl.NumberFormat("en-GB", { maximumFractionDigits: 1, minimumFractionDigits: 1 }),
};
const nextCallText = trips.map(stops => stops.map((to, i) => {
  const from = stops[i - 1];
  if (!from) return { de: "", en: "" };
  const meanKmh = 60 * Math.abs(km[to.station]! - km[from.station]!) / (to.minute - from.minute);
  const nextCall = (lang: Language) => achenseeText(lang, "nextRailCall", {
    station: ACHENSEE_RAIL_STATIONS[to.station]!.name, time: to.time, speed: speedFormats[lang].format(meanKmh),
  });
  return { de: nextCall("de"), en: nextCall("en") };
}));

/** A 10-second acceleration/braking ramp, with constant cruise over the middle of each leg. */
function progress(elapsed: number, duration: number): number {
  const ramp = Math.min(1 / 6, duration / 4);
  if (elapsed < ramp) return elapsed * elapsed / (2 * ramp * (duration - ramp));
  if (elapsed > duration - ramp) {
    const remaining = duration - elapsed;
    return 1 - remaining * remaining / (2 * ramp * (duration - ramp));
  }
  return (elapsed - ramp / 2) / (duration - ramp);
}

export function achenseeRailAt(minute: number, language: Language = "de") {
  let lastStation = 0;
  for (const [tripIndex, stops] of trips.entries()) {
    if (minute < stops[0]!.minute) break;
    for (let i = 1; i < stops.length; i++) {
      const from = stops[i - 1]!, to = stops[i]!;
      if (minute >= to.minute) continue;
      // The cars wait on the platform track while the engine changes ends at Eben.
      const dwell = from.station < 2 && to.station === 2 ? runaroundMinutes : .3;
      const arrival = to.minute - (i < stops.length - 1 ? dwell : 0);
      if (minute >= arrival) return { km: km[to.station]!, station: to.station, next: to.station, nextCall: "" };
      const fraction = progress(minute - from.minute, arrival - from.minute);
      return { km: km[from.station]! + (km[to.station]! - km[from.station]!) * fraction,
        station: from.station, next: to.station, nextCall: nextCallText[tripIndex]![i]![language] };
    }
    lastStation = stops.at(-1)!.station;
  }
  return { km: km[lastStation]!, station: lastStation, next: lastStation, nextCall: "" };
}
