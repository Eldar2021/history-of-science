import { describe, expect, it } from "vitest";
import { arcHeight, easeSpark, flightMs, pointOnPath, projectRaised, yearBetween } from "./journey";
import { isWide } from "./layout";

const samarkand = { lng: 66.98, lat: 39.65 };
const london = { lng: -0.13, lat: 51.51 };

describe("the spark's journey", () => {
  it("never shows a year 0, in either direction", () => {
    for (let i = 0; i <= 200; i++) {
      expect(yearBetween(-60, 60, i / 200)).not.toBe(0);
      expect(yearBetween(60, -60, i / 200)).not.toBe(0);
    }
  });

  it("starts and ends on exactly the years asked for", () => {
    expect(yearBetween(-585, 1420, 0)).toBe(-585);
    expect(yearBetween(-585, 1420, 1)).toBe(1420);
  });

  it("takes longer and flies higher over a longer way, within limits", () => {
    expect(flightMs(samarkand, london)).toBeGreaterThan(flightMs(london, london));
    expect(flightMs({ lng: 0, lat: 0 }, { lng: 180, lat: 0 })).toBeLessThanOrEqual(1800);
    expect(arcHeight(london, london)).toBeCloseTo(0);
    expect(arcHeight({ lng: 0, lat: 0 }, { lng: 180, lat: 0 })).toBe(0.26);
  });

  it("eases from 0 to 1", () => {
    expect(easeSpark(0)).toBe(0);
    expect(easeSpark(1)).toBe(1);
    expect(easeSpark(0.5)).toBeGreaterThan(0.5);
  });

  it("crosses the date line the short way", () => {
    expect(pointOnPath([[179, 0], [-179, 0]], 0.5)[0]).toBeCloseTo(180);
  });

  it("copes with a path of one point: two discoveries in the same city", () => {
    expect(pointOnPath([[10, 20]], 0.7)).toEqual([10, 20]);
  });

  it("sees a raised point past the horizon, but not one behind the Earth", () => {
    expect(projectRaised(95, 0, 0.2, { lng: 0, lat: 0 }, 100, 0, 0).visible).toBe(true);
    expect(projectRaised(180, 0, 0.2, { lng: 0, lat: 0 }, 100, 0, 0).visible).toBe(false);
  });
});

describe("layout", () => {
  it("is wide on a desktop and a phone on its side, stacked on anything upright", () => {
    expect(isWide(1280, 720)).toBe(true);
    expect(isWide(844, 390)).toBe(true);
    expect(isWide(390, 844)).toBe(false);
    expect(isWide(768, 1024)).toBe(false);
  });
});
