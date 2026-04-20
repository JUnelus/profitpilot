import { currency, pct } from "../utils/format";

describe("currency", () => {
    it("formats positive numbers as USD", () => {
        expect(currency(1234)).toBe("$1,234");
    });

    it("formats zero", () => {
        expect(currency(0)).toBe("$0");
    });

    it("formats decimals rounded to 0 fraction digits", () => {
        expect(currency(99.7)).toBe("$100");
    });
});

describe("pct", () => {
    it("formats 0.05 as 5.0%", () => {
        expect(pct(0.05)).toBe("5.0%");
    });

    it("formats 1 as 100.0%", () => {
        expect(pct(1)).toBe("100.0%");
    });

    it("formats 0 as 0.0%", () => {
        expect(pct(0)).toBe("0.0%");
    });
});

