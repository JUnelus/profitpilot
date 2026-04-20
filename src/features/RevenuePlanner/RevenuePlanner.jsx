import React, { useMemo } from "react";
import { LineChart } from "lucide-react";
import useLocalStorage from "../../hooks/useLocalStorage";
import { currency, pct } from "../../utils/format";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../../components/ui/tabs";
import Metric from "../../components/Metric";
import LabeledSlider from "../../components/LabeledSlider";

export default function RevenuePlanner() {
    const [dau, setDau] = useLocalStorage("pp:dau", 500);
    const [sessionsPerUser, setSessionsPerUser] = useLocalStorage("pp:sessions", 2);
    const [impressionsPerSession, setImpressionsPerSession] = useLocalStorage("pp:impsPerSession", 3);
    const [ecpm, setEcpm] = useLocalStorage("pp:ecpm", 5);
    const [affiliateClicksPerUser, setAffiliateClicksPerUser] = useLocalStorage("pp:affClicks", 0.2);
    const [affiliateConv, setAffiliateConv] = useLocalStorage("pp:affConv", 0.05);
    const [avgCommission, setAvgCommission] = useLocalStorage("pp:avgCommission", 8);
    const [subscribers, setSubscribers] = useLocalStorage("pp:subs", 150);
    const [subPrice, setSubPrice] = useLocalStorage("pp:subPrice", 4.99);
    const [monthlyChurn, setMonthlyChurn] = useLocalStorage("pp:churn", 0.08);
    const [takeRate, setTakeRate] = useLocalStorage("pp:takeRate", 0.1);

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

    return (
        <Card className="dark:bg-neutral-900 dark:border-neutral-700">
            <CardHeader className="dark:border-neutral-700">
                <LineChart className="w-5 h-5 text-neutral-600 dark:text-neutral-400" aria-hidden="true" />
                <CardTitle className="dark:text-neutral-50">Monetization Planner</CardTitle>
            </CardHeader>
            <CardContent>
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

                <Tabs defaultValue="ads">
                    <TabsList className="grid w-full grid-cols-2 sm:grid-cols-5 gap-1 h-auto p-1 mb-4 dark:bg-neutral-800">
                        <TabsTrigger value="ads" className="dark:data-[state=active]:bg-neutral-700 dark:data-[state=active]:text-white dark:text-neutral-400">Ads</TabsTrigger>
                        <TabsTrigger value="affiliate" className="dark:data-[state=active]:bg-neutral-700 dark:data-[state=active]:text-white dark:text-neutral-400">Affiliate</TabsTrigger>
                        <TabsTrigger value="subs" className="dark:data-[state=active]:bg-neutral-700 dark:data-[state=active]:text-white dark:text-neutral-400">Subscriptions</TabsTrigger>
                        <TabsTrigger value="market" className="dark:data-[state=active]:bg-neutral-700 dark:data-[state=active]:text-white dark:text-neutral-400">Marketplace</TabsTrigger>
                        <TabsTrigger value="audience" className="dark:data-[state=active]:bg-neutral-700 dark:data-[state=active]:text-white dark:text-neutral-400">Audience</TabsTrigger>
                    </TabsList>

                    <TabsContent value="ads">
                        <div className="grid md:grid-cols-2 gap-4">
                            <LabeledSlider label={`eCPM: $${ecpm.toFixed(0)}`} min={1} max={40} step={1} value={ecpm} onChange={setEcpm} />
                            <LabeledSlider label={`Impressions / session: ${impressionsPerSession}`} min={1} max={8} step={1} value={impressionsPerSession} onChange={setImpressionsPerSession} />
                        </div>
                    </TabsContent>

                    <TabsContent value="affiliate">
                        <div className="grid md:grid-cols-3 gap-4">
                            <LabeledSlider label={`Clicks per user/mo: ${affiliateClicksPerUser.toFixed(2)}`} min={0} max={2} step={0.05} value={affiliateClicksPerUser} onChange={setAffiliateClicksPerUser} />
                            <LabeledSlider label={`Conversion rate: ${pct(affiliateConv)}`} min={0.005} max={0.25} step={0.005} value={affiliateConv} onChange={setAffiliateConv} />
                            <LabeledSlider label={`Avg commission: ${currency(avgCommission)}`} min={1} max={100} step={1} value={avgCommission} onChange={setAvgCommission} />
                        </div>
                    </TabsContent>

                    <TabsContent value="subs">
                        <div className="grid md:grid-cols-3 gap-4">
                            <LabeledSlider label={`Subscribers: ${subscribers}`} min={0} max={10000} step={50} value={subscribers} onChange={setSubscribers} />
                            <LabeledSlider label={`Price: ${currency(subPrice)}`} min={0.99} max={49.99} step={0.5} value={subPrice} onChange={setSubPrice} />
                            <LabeledSlider label={`Monthly churn: ${pct(monthlyChurn)}`} min={0.0} max={0.25} step={0.005} value={monthlyChurn} onChange={setMonthlyChurn} />
                        </div>
                    </TabsContent>

                    <TabsContent value="market">
                        <div className="grid md:grid-cols-2 gap-4">
                            <LabeledSlider label={`Take rate: ${pct(takeRate)}`} min={0.05} max={0.5} step={0.01} value={takeRate} onChange={setTakeRate} />
                            <div className="rounded-xl p-4 bg-neutral-50 dark:bg-neutral-800 border text-sm text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-700">
                                GMV is a toy model: 5% of users complete one $10 task/day. Adjust in code for your niche.
                            </div>
                        </div>
                    </TabsContent>

                    <TabsContent value="audience">
                        <div className="grid md:grid-cols-3 gap-4">
                            <LabeledSlider label={`Daily Active Users: ${dau}`} min={0} max={100000} step={100} value={dau} onChange={setDau} />
                            <LabeledSlider label={`Sessions per user/day: ${sessionsPerUser}`} min={1} max={6} step={1} value={sessionsPerUser} onChange={setSessionsPerUser} />
                        </div>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}


