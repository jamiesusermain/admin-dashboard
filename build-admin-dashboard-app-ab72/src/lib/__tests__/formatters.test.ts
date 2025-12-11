import { classNames, formatCompact, formatCurrency, formatDelta, formatPercent, getDeltaIntent } from "@/lib/formatters";

describe("formatters", () => {
  it("formats currency with default precision", () => {
    expect(formatCurrency(12500)).toBe("$12,500");
  });

  it("formats percent", () => {
    expect(formatPercent(12.345, 1)).toBe("12.3%");
  });

  it("formats delta with sign", () => {
    expect(formatDelta(5.23)).toBe("+5.2%");
    expect(formatDelta(-1.11)).toBe("-1.1%");
  });

  it("chooses intent based on delta", () => {
    expect(getDeltaIntent(3)).toBe("positive");
    expect(getDeltaIntent(-1.5)).toBe("negative");
    expect(getDeltaIntent(4, true)).toBe("negative");
  });

  it("generates compact numbers", () => {
    expect(formatCompact(1200)).toBe("1.2K");
  });

  it("composes class names", () => {
    expect(classNames("text", false && "hidden", "bold")).toBe("text bold");
  });
});
