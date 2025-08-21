import React, { useMemo, useState } from "react";
import { CheckCircle2, DollarSign, LineChart, Rocket, Share2, Wallet } from "lucide-react";
import useLocalStorage from "./hooks/useLocalStorage";

const currency = (n) =>
    n.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const pct = (n) => `${(n * 100).toFixed(1)}%`;

function Metric({ label, value, sub }) {
  return (
      <div className="rounded-2xl bg-white shadow p-4 border border-neutral-200">
        <div className="text-sm text-neutral-500">{label}</div>
        <div className="text-2xl font-semibold">{value}</div>
        {sub && <div className="text-xs text-neutral-400 mt-1">{sub}</div>}
      </div>
  );
}

function LabeledSlider({ label, min, max, step, value, onChange }) {
  return (
      <div className="rounded-2xl border p-4 border-neutral-200 bg-white">
        <div className="flex items-center justify-between mb-3 gap-3">
          <span className="text-sm text-neutral-600">{label}</span>
          <input
              type="number"
              className="w-28 h-9 px-2 border rounded-md text-black"
              value={value}
              onChange={(e) => onChange(parseFloat(e.target.value || "0"))}
          />
        </div>
        <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(parseFloat(e.target.value))}
            className="w-full"
        />
      </div>
  );
}

function ThemeToggle() {
    const [dark, setDark] = React.useState(() =>
        document.documentElement.classList.contains("dark")
    );
    React.useEffect(() => {
        document.documentElement.classList.toggle("dark", dark);
        localStorage.setItem("theme", dark ? "dark" : "light");
    }, [dark]);
    React.useEffect(() => {
        const saved = localStorage.getItem("theme");
        if (saved) document.documentElement.classList.toggle("dark", saved === "dark");
    }, []);
    return (
        <button
            onClick={() => setDark(d => !d)}
            className="ml-auto rounded-full border px-3 py-1 text-sm hover:bg-neutral-100 dark:hover:bg-neutral-800"
        >
            {dark ? "🌙 Dark" : "☀️ Light"}
        </button>
    );
}

function Card({ title, icon, children }) {
  return (
      <div className="rounded-2xl shadow-xl border border-neutral-200 bg-white text-black">
        <div className="px-5 py-4 border-b border-neutral-200 flex items-center gap-2">
          {icon}
          <h2 className="text-lg font-semibold">{title}</h2>
        </div>
        <div className="p-5">{children}</div>
      </div>
  );
}

function Tabs({ tabs, value, onChange }) {
  return (
      <div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-4">
          {tabs.map((t) => (
              <button
                  key={t.value}
                  onClick={() => onChange(t.value)}
                  className={`px-3 py-2 rounded-md border text-sm ${
                      value === t.value
                          ? "bg-neutral-900 text-white border-neutral-900"
                          : "bg-white border-neutral-200 hover:bg-neutral-50"
                  }`}
              >
                {t.label}
              </button>
          ))}
        </div>
        {tabs.find((t) => t.value === value)?.content}
      </div>
  );
}

function RevenuePlanner() {
    const [dau, setDau] = useLocalStorage("pp:dau", 500);
    const [sessionsPerUser, setSessionsPerUser] = useLocalStorage("pp:sessions", 2);

    const [impressionsPerSession, setImpressionsPerSession] =
        useLocalStorage("pp:impsPerSession", 3);

    const [ecpm, setEcpm] = useLocalStorage("pp:ecpm", 5);

    const [affiliateClicksPerUser, setAffiliateClicksPerUser] =
        useLocalStorage("pp:affClicks", 0.2);

    const [affiliateConv, setAffiliateConv] =
        useLocalStorage("pp:affConv", 0.05);

    const [avgCommission, setAvgCommission] =
        useLocalStorage("pp:avgCommission", 8);

    const [subscribers, setSubscribers] =
        useLocalStorage("pp:subs", 150);

    const [subPrice, setSubPrice] =
        useLocalStorage("pp:subPrice", 4.99);

    const [monthlyChurn, setMonthlyChurn] =
        useLocalStorage("pp:churn", 0.08);

    const [takeRate, setTakeRate] =
        useLocalStorage("pp:takeRate", 0.1);

  const monthlyAdImpressions = useMemo(
      () => dau * sessionsPerUser * impressionsPerSession * 30,
      [dau, sessionsPerUser, impressionsPerSession]
  );
  const adRevenue = useMemo(() => (monthlyAdImpressions / 1000) * ecpm, [monthlyAdImpressions, ecpm]);

  const affiliateRevenue = useMemo(() => {
    const clicks = dau * affiliateClicksPerUser;
    const sales = clicks * affiliateConv;
    return sales * avgCommission;
  }, [dau, affiliateClicksPerUser, affiliateConv, avgCommission]);

  const subscriptionMRR = useMemo(() => subscribers * subPrice, [subscribers, subPrice]);
  const subscriptionNet = useMemo(() => subscriptionMRR * (1 - monthlyChurn), [subscriptionMRR, monthlyChurn]);

  const marketplaceGMV = useMemo(() => dau * 0.05 * 30 * 10, [dau]);
  const marketplaceTake = useMemo(() => marketplaceGMV * takeRate, [marketplaceGMV, takeRate]);

  const total = adRevenue + affiliateRevenue + subscriptionNet + marketplaceTake;

  const [tab, setTab] = useState("ads");

  return (
      <Card title="Monetization Planner" icon={<LineChart className="w-5 h-5" />}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
          <Metric label="Total Revenue (est)" value={currency(total)} sub="per month" />
          <Metric
              label="Ads"
              value={currency(adRevenue)}
              sub={`${(monthlyAdImpressions / 1000).toFixed(0)}k imps @ $${ecpm} eCPM`}
          />
          <Metric
              label="Affiliate"
              value={currency(affiliateRevenue)}
              sub={`${pct(affiliateConv)} CVR × ${currency(avgCommission)} comm.`}
          />
          <Metric
              label="Subscriptions (net)"
              value={currency(subscriptionNet)}
              sub={`${subscribers} subs @ ${currency(subPrice)}`}
          />
          <Metric
              label="Marketplace (take)"
              value={currency(marketplaceTake)}
              sub={`${pct(takeRate)} take on ${currency(marketplaceGMV)}`}
          />
        </div>

        <Tabs
            value={tab}
            onChange={setTab}
            tabs={[
              {
                value: "ads",
                label: "Ads",
                content: (
                    <div className="grid md:grid-cols-2 gap-4">
                      <LabeledSlider
                          label={`eCPM: $${ecpm.toFixed(0)}`}
                          min={1}
                          max={40}
                          step={1}
                          value={ecpm}
                          onChange={setEcpm}
                      />
                      <LabeledSlider
                          label={`Impressions / session: ${impressionsPerSession}`}
                          min={1}
                          max={8}
                          step={1}
                          value={impressionsPerSession}
                          onChange={setImpressionsPerSession}
                      />
                    </div>
                ),
              },
              {
                value: "affiliate",
                label: "Affiliate",
                content: (
                    <div className="grid md:grid-cols-3 gap-4">
                      <LabeledSlider
                          label={`Clicks per user/mo: ${affiliateClicksPerUser.toFixed(2)}`}
                          min={0}
                          max={2}
                          step={0.05}
                          value={affiliateClicksPerUser}
                          onChange={setAffiliateClicksPerUser}
                      />
                      <LabeledSlider
                          label={`Conversion rate: ${pct(affiliateConv)}`}
                          min={0.005}
                          max={0.25}
                          step={0.005}
                          value={affiliateConv}
                          onChange={setAffiliateConv}
                      />
                      <LabeledSlider
                          label={`Avg commission: ${currency(avgCommission)}`}
                          min={1}
                          max={100}
                          step={1}
                          value={avgCommission}
                          onChange={setAvgCommission}
                      />
                    </div>
                ),
              },
              {
                value: "subs",
                label: "Subscriptions",
                content: (
                    <div className="grid md:grid-cols-3 gap-4">
                      <LabeledSlider
                          label={`Subscribers: ${subscribers}`}
                          min={0}
                          max={10000}
                          step={50}
                          value={subscribers}
                          onChange={setSubscribers}
                      />
                      <LabeledSlider
                          label={`Price: ${currency(subPrice)}`}
                          min={0.99}
                          max={49.99}
                          step={0.5}
                          value={subPrice}
                          onChange={setSubPrice}
                      />
                      <LabeledSlider
                          label={`Monthly churn: ${pct(monthlyChurn)}`}
                          min={0.0}
                          max={0.25}
                          step={0.005}
                          value={monthlyChurn}
                          onChange={setMonthlyChurn}
                      />
                    </div>
                ),
              },
              {
                value: "market",
                label: "Marketplace",
                content: (
                    <div className="grid md:grid-cols-2 gap-4">
                      <LabeledSlider
                          label={`Take rate: ${pct(takeRate)}`}
                          min={0.05}
                          max={0.5}
                          step={0.01}
                          value={takeRate}
                          onChange={setTakeRate}
                      />
                      <div className="rounded-xl p-4 bg-neutral-50 border text-sm text-neutral-600 border-neutral-200">
                        GMV is a toy model: 5% of users complete one $10 task/day. Adjust in code for your niche.
                      </div>
                    </div>
                ),
              },
              {
                value: "audience",
                label: "Audience",
                content: (
                    <div className="grid md:grid-cols-3 gap-4">
                      <LabeledSlider
                          label={`Daily Active Users: ${dau}`}
                          min={0}
                          max={100000}
                          step={100}
                          value={dau}
                          onChange={setDau}
                      />
                      <LabeledSlider
                          label={`Sessions per user/day: ${sessionsPerUser}`}
                          min={1}
                          max={6}
                          step={1}
                          value={sessionsPerUser}
                          onChange={setSessionsPerUser}
                      />
                    </div>
                ),
              },
            ]}
        />
      </Card>
  );
}

function TaskMarketplace() {
  const [onlyRemote, setOnlyRemote] = useState(true);
  const tasks = [
    { id: 1, title: "Caption 20 short videos", payout: 25, remote: true, eta: "1–2h" },
    { id: 2, title: "Mystery shop a cafe", payout: 18, remote: false, eta: "30–45m" },
    { id: 3, title: "Classify 500 product images", payout: 45, remote: true, eta: "3–4h" },
    { id: 4, title: "Transcribe an interview (30m)", payout: 22, remote: true, eta: "1–2h" },
    { id: 5, title: "Audit local menu prices", payout: 35, remote: false, eta: "2–3h" },
  ];
  const filtered = tasks.filter((t) => (onlyRemote ? t.remote : true));
  return (
      <Card title="Task Marketplace (Demo)" icon={<Wallet className="w-5 h-5" />}>
        <div className="flex items-center gap-3 mb-4">
          <input
              type="checkbox"
              checked={onlyRemote}
              onChange={(e) => setOnlyRemote(e.target.checked)}
          />
          <span className="text-sm text-neutral-600">Show remote-only</span>
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          {filtered.map((t) => (
              <div
                  key={t.id}
                  className="rounded-xl border p-4 flex items-center justify-between bg-white border-neutral-200"
              >
                <div>
                  <div className="font-medium">{t.title}</div>
                  <div className="text-xs text-neutral-500">
                    ETA {t.eta} • {t.remote ? "Remote" : "In person"}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-green-600 font-semibold">{currency(t.payout)}</div>
                <button className="px-3 py-2 rounded-md bg-neutral-900 text-white text-sm hover:bg-neutral-800">
                    Apply
                </button>
                </div>
              </div>
          ))}
        </div>
      </Card>
  );
}

function ReferralLab() {
  const [username, setUsername] = useState("jimmy");
  const code = useMemo(() => Math.random().toString(36).slice(2, 8), []);
  const link = `https://profitpilot.app/r/${username}?c=${code}`;

  const save = () => {
    const payload = { username, code, createdAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `referral_${username}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
      <Card title="Referral Lab" icon={<Share2 className="w-5 h-5" />}>
        <div className="grid sm:grid-cols-3 gap-3 items-end mb-4">
          <div className="sm:col-span-2">
            <label className="text-sm text-neutral-600">Your handle</label>
            <input
                className="w-full h-10 px-3 border rounded-md"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="yourname"
            />
          </div>
          <button
              onClick={save}
              className="h-10 rounded-md bg-neutral-900 text-white px-4"
          >
            Export Code
          </button>
        </div>
        <div className="rounded-xl border p-4 bg-neutral-50 text-sm border-neutral-200">
          <div className="flex items-center gap-2 text-neutral-700">
            <CheckCircle2 className="w-4 h-4" /> Your referral link
          </div>
          <div className="font-mono text-xs mt-2 break-all">{link}</div>
          <div className="text-xs text-neutral-500 mt-2">
            Hook to a backend later to track clicks, installs, payouts.
          </div>
        </div>
      </Card>
  );
}

function NicheIdeas() {
  const ideas = [
    {
      icon: <DollarSign className="w-4 h-4" />,
      name: "Cashback Hub",
      desc: "Aggregate promo codes & card offers with affiliate links.",
      mo: 1200,
    },
    {
      icon: <Wallet className="w-4 h-4" />,
      name: "Microtasks",
      desc: "Local + remote gigs; take a % of payouts.",
      mo: 3400,
    },
    {
      icon: <Rocket className="w-4 h-4" />,
      name: "Creator Tools",
      desc: "Charge $5–$15/mo for analytics/templates.",
      mo: 5600,
    },
  ];
  return (
      <Card title="Proven Niches" icon={<Rocket className="w-5 h-5" />}>
        <div className="grid md:grid-cols-3 gap-3">
          {ideas.map((i, idx) => (
              <div
                  key={idx}
                  className="rounded-xl border p-4 bg-white border-neutral-200"
              >
                <div className="text-sm flex items-center gap-2 font-medium">
                  {i.icon} {i.name}
                </div>
                <div className="text-xs text-neutral-500 mt-1">{i.desc}</div>
                <div className="mt-3 text-xs text-neutral-500">
                  Example monthly revenue potential:{" "}
                  <span className="font-semibold text-neutral-800">
                {currency(i.mo)}
              </span>
                </div>
              </div>
          ))}
        </div>
      </Card>
  );
}

export default function App() {
    return (
        <div className="min-h-screen w-full bg-gradient-to-b from-neutral-50 to-white">
            <div className="max-w-6xl mx-auto px-4 py-10">
                <header className="mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                        ProfitPilot <span className="text-neutral-400 font-normal">— money-making app MVP</span>
                    </h1>
                    <p className="text-neutral-600 mt-2">
                        Plan revenue, test niches, generate referral links, and showcase a simple task marketplace — all in one lightweight MVP you can extend.
                    </p>
                    <div className="flex items-center gap-3"><ThemeToggle /></div>
                </header>

                <div className="grid gap-6">
                    <RevenuePlanner />
                    <div className="grid md:grid-cols-2 gap-6">
                        <TaskMarketplace />
                        <ReferralLab />
                    </div>
                    <NicheIdeas />
                </div>

                <footer className="mt-10 text-xs text-neutral-500">
                    Built as a starter. Wire in auth, a database (Supabase/Firebase/Postgres), payments (Stripe), and analytics when you’re ready.
                </footer>
            </div>
        </div>
    );
}
