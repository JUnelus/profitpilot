import { renderHook, act } from "@testing-library/react";
import useLocalStorage from "../hooks/useLocalStorage";

beforeEach(() => {
    localStorage.clear();
});

describe("useLocalStorage", () => {
    it("returns initial value when nothing stored", () => {
        const { result } = renderHook(() => useLocalStorage("test-key", 42));
        expect(result.current[0]).toBe(42);
    });

    it("persists value to localStorage", () => {
        const { result } = renderHook(() => useLocalStorage("test-key", 0));
        act(() => result.current[1](99));
        expect(result.current[0]).toBe(99);
        expect(JSON.parse(localStorage.getItem("test-key"))).toBe(99);
    });

    it("reads previously stored value", () => {
        localStorage.setItem("test-key", JSON.stringify("hello"));
        const { result } = renderHook(() => useLocalStorage("test-key", "default"));
        expect(result.current[0]).toBe("hello");
    });

    it("handles corrupted localStorage gracefully", () => {
        localStorage.setItem("test-key", "not-json{{{");
        const { result } = renderHook(() => useLocalStorage("test-key", "fallback"));
        expect(result.current[0]).toBe("fallback");
    });
});

