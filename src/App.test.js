import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

// Mock lazy-loaded components
jest.mock("./features/RevenuePlanner/RevenuePlanner", () => {
    return function MockRevenuePlanner() {
        return <div data-testid="revenue-planner">Revenue Planner</div>;
    };
});
jest.mock("./features/TaskMarketplace/TaskMarketplace", () => {
    return function MockTaskMarketplace() {
        return <div data-testid="task-marketplace">Task Marketplace</div>;
    };
});
jest.mock("./features/ReferralLab/ReferralLab", () => {
    return function MockReferralLab() {
        return <div data-testid="referral-lab">Referral Lab</div>;
    };
});
jest.mock("./features/NicheIdeas/NicheIdeas", () => {
    return function MockNicheIdeas() {
        return <div data-testid="niche-ideas">Niche Ideas</div>;
    };
});

describe("App", () => {
    it("renders the header", async () => {
        render(<App />);
        const headings = screen.getAllByText(/ProfitPilot/);
        expect(headings.length).toBeGreaterThan(0);
    });

    it("renders skip-to-content link", () => {
        render(<App />);
        expect(screen.getByText("Skip to main content")).toBeInTheDocument();
    });

    it("renders the main landmark", () => {
        render(<App />);
        expect(screen.getByRole("main")).toBeInTheDocument();
    });

    it("renders all feature sections", async () => {
        render(<App />);
        expect(await screen.findByTestId("revenue-planner")).toBeInTheDocument();
        expect(await screen.findByTestId("task-marketplace")).toBeInTheDocument();
        expect(await screen.findByTestId("referral-lab")).toBeInTheDocument();
        expect(await screen.findByTestId("niche-ideas")).toBeInTheDocument();
    });

    it("renders the footer", () => {
        render(<App />);
        expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    });
});
