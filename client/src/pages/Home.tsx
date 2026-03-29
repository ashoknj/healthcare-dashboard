/**
 * DESIGN: "Vital Signs" — Deep Navy Medical Analytics Dashboard
 * - Dark navy base (#0F1B2D), teal-cyan accent (#06B6D4)
 * - Space Grotesk headings, Inter body
 * - 6 disease-specific colors, glass-morphism cards
 * - Recharts for all interactive visualizations
 */

import { useState, useEffect, useRef } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, LineChart, Line, AreaChart, Area,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ComposedChart,
} from "recharts";

// ── Data ─────────────────────────────────────────────────────────────────────

const DISEASE_COLORS: Record<string, string> = {
  Arthritis:    "#06B6D4",
  Diabetes:     "#22C55E",
  Hypertension: "#818CF8",
  Obesity:      "#F59E0B",
  Cancer:       "#F87171",
  Asthma:       "#FB923C",
};

const GENDER_COLORS = ["#06B6D4", "#F472B6"];
const BLOOD_COLORS = ["#06B6D4","#22C55E","#818CF8","#F59E0B","#F87171","#FB923C","#A78BFA","#34D399"];
const ADMISSION_COLORS = ["#06B6D4","#F59E0B","#F87171"];
const INSURANCE_COLORS = ["#06B6D4","#22C55E","#818CF8","#F59E0B","#F87171"];
const TEST_COLORS = ["#F87171","#22C55E","#F59E0B"];

const diseaseData = [
  { name: "Arthritis",    count: 9308,  color: DISEASE_COLORS.Arthritis },
  { name: "Diabetes",     count: 9304,  color: DISEASE_COLORS.Diabetes },
  { name: "Hypertension", count: 9245,  color: DISEASE_COLORS.Hypertension },
  { name: "Obesity",      count: 9231,  color: DISEASE_COLORS.Obesity },
  { name: "Cancer",       count: 9227,  color: DISEASE_COLORS.Cancer },
  { name: "Asthma",       count: 9185,  color: DISEASE_COLORS.Asthma },
];

const ageGroupData = [
  { group: "<18",   count: 116 },
  { group: "18-29", count: 9577 },
  { group: "30-44", count: 12244 },
  { group: "45-59", count: 12415 },
  { group: "60-74", count: 12162 },
  { group: "75+",   count: 8986 },
];

const genderData = [
  { name: "Male",   value: 27774 },
  { name: "Female", value: 27726 },
];

const bloodData = [
  { type: "A-",  count: 6969 },
  { type: "A+",  count: 6956 },
  { type: "AB+", count: 6947 },
  { type: "AB-", count: 6945 },
  { type: "B+",  count: 6945 },
  { type: "B-",  count: 6944 },
  { type: "O+",  count: 6917 },
  { type: "O-",  count: 6877 },
];

const admissionData = [
  { name: "Elective",  value: 18655 },
  { name: "Urgent",    value: 18576 },
  { name: "Emergency", value: 18269 },
];

const insuranceData = [
  { name: "Cigna",            value: 11249 },
  { name: "Medicare",         value: 11154 },
  { name: "UnitedHealthcare", value: 11125 },
  { name: "Blue Cross",       value: 11059 },
  { name: "Aetna",            value: 10913 },
];

const testData = [
  { name: "Abnormal",     value: 18627 },
  { name: "Normal",       value: 18517 },
  { name: "Inconclusive", value: 18356 },
];

const billingByCondition = [
  { name: "Obesity",      avg: 25805.97 },
  { name: "Diabetes",     avg: 25638.41 },
  { name: "Asthma",       avg: 25635.25 },
  { name: "Arthritis",    avg: 25497.33 },
  { name: "Hypertension", avg: 25497.10 },
  { name: "Cancer",       avg: 25161.79 },
];

const medicationData = [
  { name: "Lipitor",     count: 11140 },
  { name: "Ibuprofen",   count: 11127 },
  { name: "Aspirin",     count: 11094 },
  { name: "Paracetamol", count: 11071 },
  { name: "Penicillin",  count: 11068 },
];

// Monthly admissions 2019-05 to 2024-04 (excluding partial 2024-05)
const admissionsOverTime = [
  {m:"May'19",v:686},{m:"Jun'19",v:907},{m:"Jul'19",v:957},{m:"Aug'19",v:1001},{m:"Sep'19",v:936},{m:"Oct'19",v:1013},{m:"Nov'19",v:959},{m:"Dec'19",v:928},
  {m:"Jan'20",v:950},{m:"Feb'20",v:881},{m:"Mar'20",v:937},{m:"Apr'20",v:924},{m:"May'20",v:978},{m:"Jun'20",v:935},{m:"Jul'20",v:1007},{m:"Aug'20",v:1014},{m:"Sep'20",v:904},{m:"Oct'20",v:962},{m:"Nov'20",v:904},{m:"Dec'20",v:889},
  {m:"Jan'21",v:933},{m:"Feb'21",v:837},{m:"Mar'21",v:969},{m:"Apr'21",v:870},{m:"May'21",v:903},{m:"Jun'21",v:926},{m:"Jul'21",v:978},{m:"Aug'21",v:894},{m:"Sep'21",v:867},{m:"Oct'21",v:893},{m:"Nov'21",v:908},{m:"Dec'21",v:953},
  {m:"Jan'22",v:969},{m:"Feb'22",v:777},{m:"Mar'22",v:938},{m:"Apr'22",v:880},{m:"May'22",v:892},{m:"Jun'22",v:970},{m:"Jul'22",v:951},{m:"Aug'22",v:955},{m:"Sep'22",v:919},{m:"Oct'22",v:912},{m:"Nov'22",v:896},{m:"Dec'22",v:958},
  {m:"Jan'23",v:931},{m:"Feb'23",v:880},{m:"Mar'23",v:922},{m:"Apr'23",v:898},{m:"May'23",v:927},{m:"Jun'23",v:961},{m:"Jul'23",v:919},{m:"Aug'23",v:968},{m:"Sep'23",v:920},{m:"Oct'23",v:898},{m:"Nov'23",v:881},{m:"Dec'23",v:921},
  {m:"Jan'24",v:909},{m:"Feb'24",v:880},{m:"Mar'24",v:906},{m:"Apr'24",v:946},
];

const billingHistogramData = [
  {range:"$0-5k",count:4453},{range:"$5-10k",count:5691},{range:"$10-15k",count:5582},
  {range:"$15-20k",count:5605},{range:"$20-25k",count:5711},{range:"$25-30k",count:5680},
  {range:"$30-35k",count:5628},{range:"$35-40k",count:5612},{range:"$40-45k",count:5694},
  {range:"$45-50k",count:5278},{range:"$50-55k",count:458},
];

const diseaseGenderData = [
  { name: "Arthritis",    Female: 4686, Male: 4622 },
  { name: "Asthma",       Female: 4553, Male: 4632 },
  { name: "Cancer",       Female: 4602, Male: 4625 },
  { name: "Diabetes",     Female: 4651, Male: 4653 },
  { name: "Hypertension", Female: 4612, Male: 4633 },
  { name: "Obesity",      Female: 4622, Male: 4609 },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

function formatNumber(n: number) {
  return n.toLocaleString();
}

function formatCurrency(n: number) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

const tooltipStyle = {
  backgroundColor: "#162032",
  border: "1px solid rgba(6,182,212,0.3)",
  borderRadius: "8px",
  color: "#E2EBF5",
  fontSize: "13px",
};

// ── Animated counter ──────────────────────────────────────────────────────────

function AnimatedNumber({ value, prefix = "", suffix = "", decimals = 0 }: {
  value: number; prefix?: string; suffix?: string; decimals?: number;
}) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<number>(0);

  useEffect(() => {
    const start = 0;
    const end = value;
    const duration = 1200;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = start + (end - start) * eased;
      setDisplay(current);
      if (progress < 1) {
        ref.current = requestAnimationFrame(animate);
      }
    };
    ref.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(ref.current);
  }, [value]);

  const formatted = decimals > 0
    ? display.toFixed(decimals)
    : Math.round(display).toLocaleString();

  return <span>{prefix}{formatted}{suffix}</span>;
}

// ── Section header ─────────────────────────────────────────────────────────────

function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
        {title}
      </h2>
      {subtitle && <p className="text-sm mt-1" style={{ color: "oklch(0.58 0.02 230)" }}>{subtitle}</p>}
    </div>
  );
}

// ── Stat card ──────────────────────────────────────────────────────────────────

function StatCard({ label, value, sub, accent = "#06B6D4", icon }: {
  label: string; value: string | number; sub?: string; accent?: string; icon: string;
}) {
  return (
    <div className="rounded-xl p-5 flex flex-col gap-2 glow-border transition-all duration-300"
      style={{ background: "oklch(0.17 0.028 240 / 0.9)" }}>
      <div className="flex items-center justify-between">
        <span className="text-2xl">{icon}</span>
        <div className="w-2 h-2 rounded-full" style={{ background: accent, boxShadow: `0 0 8px ${accent}` }} />
      </div>
      <div className="stat-number text-3xl font-bold" style={{ color: accent }}>
        {typeof value === "number" ? <AnimatedNumber value={value} /> : value}
      </div>
      <div className="text-sm font-medium text-white/80">{label}</div>
      {sub && <div className="text-xs" style={{ color: "oklch(0.55 0.02 230)" }}>{sub}</div>}
    </div>
  );
}

// ── Chart card wrapper ─────────────────────────────────────────────────────────

function ChartCard({ title, subtitle, children, className = "" }: {
  title: string; subtitle?: string; children: React.ReactNode; className?: string;
}) {
  return (
    <div className={`rounded-xl p-5 glow-border ${className}`}
      style={{ background: "oklch(0.17 0.028 240 / 0.9)" }}>
      <div className="mb-4">
        <h3 className="text-base font-semibold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{title}</h3>
        {subtitle && <p className="text-xs mt-0.5" style={{ color: "oklch(0.55 0.02 230)" }}>{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

// ── Custom tooltip ─────────────────────────────────────────────────────────────

function CustomTooltip({ active, payload, label, formatter }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div style={tooltipStyle} className="px-3 py-2 shadow-xl">
      <p className="font-semibold text-white mb-1">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color || "#06B6D4" }}>
          {p.name}: {formatter ? formatter(p.value) : formatNumber(p.value)}
        </p>
      ))}
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────────────────

export default function Home() {
  const [activeSection, setActiveSection] = useState("overview");

  const navItems = [
    { id: "overview",    label: "Overview",        icon: "📊" },
    { id: "demographics",label: "Demographics",    icon: "👥" },
    { id: "clinical",    label: "Clinical",         icon: "🏥" },
    { id: "financial",   label: "Financial",        icon: "💰" },
    { id: "timeline",    label: "Timeline",         icon: "📅" },
  ];

  const scrollTo = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Update active section on scroll
  useEffect(() => {
    const handler = () => {
      const sections = navItems.map(n => n.id);
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "oklch(0.13 0.025 240)" }}>

      {/* ── Hero ── */}
      <div className="relative overflow-hidden" style={{ minHeight: "320px" }}>
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663489974801/TAmrrxvAzYGHGWHCLNhVCQ/hero-banner-cvpougf4eRTWdysAJ6Jpqp.webp"
          alt="Healthcare analytics banner"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: 0.45 }}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, oklch(0.13 0.025 240 / 0.3) 0%, oklch(0.13 0.025 240) 100%)" }} />
        <div className="relative container py-16">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-1 h-8 rounded-full" style={{ background: "#06B6D4", boxShadow: "0 0 12px #06B6D4" }} />
            <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#06B6D4" }}>
              Healthcare Analytics
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Healthcare Dataset
            <br />
            <span style={{ color: "#06B6D4" }}>Overview Dashboard</span>
          </h1>
          <p className="text-base max-w-2xl" style={{ color: "oklch(0.72 0.015 220)" }}>
            Comprehensive analysis of <strong className="text-white">55,500 patient records</strong> spanning 6 medical conditions,
            covering demographics, clinical outcomes, billing patterns, and admission trends from 2019 to 2024.
          </p>
        </div>
      </div>

      {/* ── Sticky nav ── */}
      <div className="sticky top-0 z-50 border-b" style={{ background: "oklch(0.15 0.027 240 / 0.95)", borderColor: "oklch(1 0 0 / 0.08)", backdropFilter: "blur(12px)" }}>
        <div className="container">
          <div className="flex gap-1 overflow-x-auto py-2 scrollbar-none">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200"
                style={{
                  background: activeSection === item.id ? "oklch(0.65 0.18 195 / 0.15)" : "transparent",
                  color: activeSection === item.id ? "#06B6D4" : "oklch(0.65 0.02 230)",
                  border: activeSection === item.id ? "1px solid oklch(0.65 0.18 195 / 0.3)" : "1px solid transparent",
                }}
              >
                <span>{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="container py-10 space-y-16">

        {/* ── OVERVIEW ── */}
        <section id="overview">
          <SectionHeader title="Dataset Overview" subtitle="Key metrics at a glance across all 55,500 patient records" />

          {/* KPI cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            <StatCard label="Total Records"        value={55500}    sub="No missing values"    icon="📋" accent="#06B6D4" />
            <StatCard label="Medical Conditions"   value={6}        sub="Evenly distributed"   icon="🩺" accent="#22C55E" />
            <StatCard label="Avg Patient Age"      value={51.5}     sub="Range: 13–89 yrs"     icon="👤" accent="#818CF8" />
            <StatCard label="Avg Billing"          value={25539}    sub="Median: $25,538"      icon="💵" accent="#F59E0B" />
            <StatCard label="Avg Length of Stay"   value={15.5}     sub="Range: 1–30 days"     icon="🛏️" accent="#F87171" />
            <StatCard label="Date Range"           value="5 yrs"    sub="2019–2024"            icon="📅" accent="#FB923C" />
          </div>

          {/* Disease distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ChartCard title="Disease Distribution" subtitle="Patient count by medical condition">
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={diseaseData} layout="vertical" margin={{ left: 10, right: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                  <XAxis type="number" tick={{ fill: "oklch(0.58 0.02 230)", fontSize: 12 }} tickFormatter={v => `${(v/1000).toFixed(1)}k`} />
                  <YAxis type="category" dataKey="name" tick={{ fill: "#E2EBF5", fontSize: 13, fontFamily: "'Space Grotesk', sans-serif" }} width={90} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                    {diseaseData.map((d, i) => (
                      <Cell key={i} fill={d.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Disease Share" subtitle="Proportional breakdown of all conditions">
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie data={diseaseData} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={100} innerRadius={55} paddingAngle={3}>
                    {diseaseData.map((d, i) => (
                      <Cell key={i} fill={d.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => formatNumber(v)} />
                  <Legend formatter={(v) => <span style={{ color: "#E2EBF5", fontSize: 12 }}>{v}</span>} />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </section>

        {/* ── DEMOGRAPHICS ── */}
        <section id="demographics">
          <SectionHeader title="Patient Demographics" subtitle="Age, gender, and blood type distribution" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Age groups */}
            <ChartCard title="Age Group Distribution" subtitle="Patients by age bracket" className="lg:col-span-2">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={ageGroupData} margin={{ left: 0, right: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="group" tick={{ fill: "#E2EBF5", fontSize: 13 }} />
                  <YAxis tick={{ fill: "oklch(0.58 0.02 230)", fontSize: 12 }} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                    {ageGroupData.map((_, i) => (
                      <Cell key={i} fill={`oklch(${0.55 + i * 0.05} 0.18 ${195 + i * 10})`} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* Gender */}
            <ChartCard title="Gender Split" subtitle="Near-equal distribution">
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={genderData} dataKey="value" cx="50%" cy="45%" outerRadius={90} innerRadius={50} paddingAngle={4}>
                    {genderData.map((_, i) => <Cell key={i} fill={GENDER_COLORS[i]} />)}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => formatNumber(v)} />
                  <Legend formatter={(v) => <span style={{ color: "#E2EBF5", fontSize: 12 }}>{v}</span>} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-6 mt-2">
                <div className="text-center">
                  <div className="text-lg font-bold" style={{ color: "#06B6D4", fontFamily: "'Space Grotesk', sans-serif" }}>50.0%</div>
                  <div className="text-xs" style={{ color: "oklch(0.58 0.02 230)" }}>Male</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold" style={{ color: "#F472B6", fontFamily: "'Space Grotesk', sans-serif" }}>50.0%</div>
                  <div className="text-xs" style={{ color: "oklch(0.58 0.02 230)" }}>Female</div>
                </div>
              </div>
            </ChartCard>
          </div>

          {/* Blood types */}
          <ChartCard title="Blood Type Distribution" subtitle="All 8 ABO/Rh blood types — remarkably uniform">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={bloodData} margin={{ left: 0, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="type" tick={{ fill: "#E2EBF5", fontSize: 13 }} />
                <YAxis tick={{ fill: "oklch(0.58 0.02 230)", fontSize: 12 }} domain={[6700, 7100]} tickFormatter={v => `${(v/1000).toFixed(1)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {bloodData.map((_, i) => <Cell key={i} fill={BLOOD_COLORS[i]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Disease by gender */}
          <div className="mt-6">
            <ChartCard title="Disease by Gender" subtitle="Female vs. Male patient count per condition">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={diseaseGenderData} margin={{ left: 0, right: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" tick={{ fill: "#E2EBF5", fontSize: 12 }} />
                  <YAxis tick={{ fill: "oklch(0.58 0.02 230)", fontSize: 12 }} tickFormatter={v => `${(v/1000).toFixed(1)}k`} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => formatNumber(v)} />
                  <Legend formatter={(v) => <span style={{ color: "#E2EBF5", fontSize: 12 }}>{v}</span>} />
                  <Bar dataKey="Female" fill="#F472B6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Male"   fill="#06B6D4" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </section>

        {/* ── CLINICAL ── */}
        <section id="clinical">
          <SectionHeader title="Clinical Insights" subtitle="Admission types, test results, medications, and length of stay" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {/* Admission type */}
            <ChartCard title="Admission Types" subtitle="How patients were admitted">
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={admissionData} dataKey="value" cx="50%" cy="50%" outerRadius={80} innerRadius={45} paddingAngle={4}>
                    {admissionData.map((_, i) => <Cell key={i} fill={ADMISSION_COLORS[i]} />)}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => formatNumber(v)} />
                  <Legend formatter={(v) => <span style={{ color: "#E2EBF5", fontSize: 11 }}>{v}</span>} />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* Test results */}
            <ChartCard title="Test Results" subtitle="Outcome distribution">
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={testData} dataKey="value" cx="50%" cy="50%" outerRadius={80} innerRadius={45} paddingAngle={4}>
                    {testData.map((_, i) => <Cell key={i} fill={TEST_COLORS[i]} />)}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => formatNumber(v)} />
                  <Legend formatter={(v) => <span style={{ color: "#E2EBF5", fontSize: 11 }}>{v}</span>} />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* Insurance */}
            <ChartCard title="Insurance Providers" subtitle="Coverage distribution">
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={insuranceData} dataKey="value" cx="50%" cy="50%" outerRadius={80} innerRadius={45} paddingAngle={4}>
                    {insuranceData.map((_, i) => <Cell key={i} fill={INSURANCE_COLORS[i]} />)}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => formatNumber(v)} />
                  <Legend formatter={(v) => <span style={{ color: "#E2EBF5", fontSize: 10 }}>{v}</span>} />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Medications */}
            <ChartCard title="Top Medications" subtitle="Most frequently prescribed drugs">
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={medicationData} layout="vertical" margin={{ left: 10, right: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                  <XAxis type="number" tick={{ fill: "oklch(0.58 0.02 230)", fontSize: 12 }} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
                  <YAxis type="category" dataKey="name" tick={{ fill: "#E2EBF5", fontSize: 13 }} width={80} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" fill="#818CF8" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* Length of stay stats */}
            <ChartCard title="Length of Stay" subtitle="Distribution of hospital stay duration (days)">
              <div className="grid grid-cols-2 gap-4 mb-4">
                {[
                  { label: "Mean Stay",   value: "15.5 days", color: "#06B6D4" },
                  { label: "Median Stay", value: "15.0 days", color: "#22C55E" },
                  { label: "Min Stay",    value: "1 day",     color: "#F59E0B" },
                  { label: "Max Stay",    value: "30 days",   color: "#F87171" },
                ].map(s => (
                  <div key={s.label} className="rounded-lg p-3 text-center" style={{ background: "oklch(0.20 0.022 240)" }}>
                    <div className="text-xl font-bold" style={{ color: s.color, fontFamily: "'Space Grotesk', sans-serif" }}>{s.value}</div>
                    <div className="text-xs mt-1" style={{ color: "oklch(0.58 0.02 230)" }}>{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="text-xs text-center" style={{ color: "oklch(0.55 0.02 230)" }}>
                Stays are uniformly distributed from 1 to 30 days, with ~1,850 patients per day-bucket.
              </div>
            </ChartCard>
          </div>
        </section>

        {/* ── FINANCIAL ── */}
        <section id="financial">
          <SectionHeader title="Financial Analysis" subtitle="Billing amounts, insurance coverage, and cost by condition" />

          {/* Billing KPIs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: "Mean Billing",   value: "$25,539", color: "#06B6D4" },
              { label: "Median Billing", value: "$25,538", color: "#22C55E" },
              { label: "Max Billing",    value: "$52,764", color: "#F59E0B" },
              { label: "Std Deviation",  value: "$14,211", color: "#818CF8" },
            ].map(s => (
              <div key={s.label} className="rounded-xl p-4 glow-border" style={{ background: "oklch(0.17 0.028 240 / 0.9)" }}>
                <div className="text-2xl font-bold" style={{ color: s.color, fontFamily: "'Space Grotesk', sans-serif" }}>{s.value}</div>
                <div className="text-sm mt-1 text-white/70">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Billing histogram */}
            <ChartCard title="Billing Distribution" subtitle="Number of patients per billing range">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={billingHistogramData} margin={{ left: 0, right: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="range" tick={{ fill: "#E2EBF5", fontSize: 11 }} angle={-30} textAnchor="end" height={45} />
                  <YAxis tick={{ fill: "oklch(0.58 0.02 230)", fontSize: 12 }} tickFormatter={v => `${(v/1000).toFixed(1)}k`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {billingHistogramData.map((_, i) => (
                      <Cell key={i} fill={`oklch(${0.55 + i * 0.015} ${0.20 - i * 0.01} 195)`} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* Avg billing by condition */}
            <ChartCard title="Avg Billing by Condition" subtitle="Mean billing amount per medical condition">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={billingByCondition} layout="vertical" margin={{ left: 10, right: 30 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                  <XAxis type="number" tick={{ fill: "oklch(0.58 0.02 230)", fontSize: 12 }} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} domain={[24000, 26500]} />
                  <YAxis type="category" dataKey="name" tick={{ fill: "#E2EBF5", fontSize: 13 }} width={90} />
                  <Tooltip content={<CustomTooltip formatter={(v: number) => formatCurrency(v)} />} />
                  <Bar dataKey="avg" radius={[0, 6, 6, 0]}>
                    {billingByCondition.map((d, i) => (
                      <Cell key={i} fill={DISEASE_COLORS[d.name] || "#06B6D4"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>

          {/* Insurance breakdown */}
          <div className="mt-6">
            <ChartCard title="Insurance Provider Breakdown" subtitle="Patient count per insurance provider">
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={insuranceData} margin={{ left: 0, right: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" tick={{ fill: "#E2EBF5", fontSize: 13 }} />
                  <YAxis tick={{ fill: "oklch(0.58 0.02 230)", fontSize: 12 }} tickFormatter={v => `${(v/1000).toFixed(0)}k`} domain={[10000, 12000]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                    {insuranceData.map((_, i) => <Cell key={i} fill={INSURANCE_COLORS[i]} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </section>

        {/* ── TIMELINE ── */}
        <section id="timeline">
          <SectionHeader title="Admission Timeline" subtitle="Monthly patient admissions from May 2019 to April 2024" />

          <ChartCard title="Monthly Admissions Over Time" subtitle="~900–1,000 admissions per month with consistent volume across years">
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={admissionsOverTime} margin={{ left: 0, right: 10, top: 10 }}>
                <defs>
                  <linearGradient id="admGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#06B6D4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#06B6D4" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="m" tick={{ fill: "oklch(0.58 0.02 230)", fontSize: 10 }} interval={5} />
                <YAxis tick={{ fill: "oklch(0.58 0.02 230)", fontSize: 12 }} domain={[600, 1100]} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [formatNumber(v), "Admissions"]} />
                <Area type="monotone" dataKey="v" stroke="#06B6D4" strokeWidth={2} fill="url(#admGrad)" dot={false} activeDot={{ r: 5, fill: "#06B6D4" }} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Summary insights */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                title: "Stable Volume",
                body: "Monthly admissions remain consistently between 870–1,013 patients, indicating a steady patient intake with no dramatic seasonal spikes.",
                color: "#06B6D4",
              },
              {
                title: "Peak Month",
                body: "October 2019 recorded the highest single-month admissions at 1,013 patients. August 2020 followed closely at 1,014.",
                color: "#22C55E",
              },
              {
                title: "Low Outlier",
                body: "February 2022 saw the lowest full-month count at 777 admissions — the only month significantly below the 900-patient baseline.",
                color: "#F59E0B",
              },
            ].map(ins => (
              <div key={ins.title} className="rounded-xl p-5 glow-border" style={{ background: "oklch(0.17 0.028 240 / 0.9)" }}>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: ins.color, boxShadow: `0 0 8px ${ins.color}` }} />
                  <h4 className="font-semibold text-white text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{ins.title}</h4>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "oklch(0.65 0.015 230)" }}>{ins.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Data quality note ── */}
        <section>
          <div className="rounded-xl p-6 border" style={{ background: "oklch(0.17 0.028 240 / 0.9)", borderColor: "oklch(0.65 0.18 195 / 0.2)" }}>
            <h3 className="font-semibold text-white mb-3 flex items-center gap-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              <span style={{ color: "#06B6D4" }}>ℹ</span> Dataset Quality Notes
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm" style={{ color: "oklch(0.65 0.015 230)" }}>
              <div>
                <strong className="text-white">Completeness:</strong> All 55,500 records are complete — zero missing values across all 15 columns.
              </div>
              <div>
                <strong className="text-white">Balance:</strong> Disease categories, blood types, genders, and insurance providers are all remarkably evenly distributed, suggesting a synthetic or carefully curated dataset.
              </div>
              <div>
                <strong className="text-white">Billing Anomaly:</strong> A small number of records show negative billing amounts (min: −$2,008), which may represent adjustments, credits, or data entry errors.
              </div>
              <div>
                <strong className="text-white">Age Range:</strong> Patients range from 13 to 89 years. Only 116 patients are under 18, making this predominantly an adult dataset.
              </div>
            </div>
          </div>
        </section>

      </div>

      {/* ── Footer ── */}
      <footer className="border-t mt-10 py-8" style={{ borderColor: "oklch(1 0 0 / 0.06)", background: "oklch(0.15 0.027 240)" }}>
        <div className="container text-center text-sm" style={{ color: "oklch(0.48 0.015 230)" }}>
          <p>Healthcare Dataset Overview Dashboard &mdash; 55,500 patient records &bull; 6 conditions &bull; 2019–2024</p>
          <p className="mt-1">Built with React + Recharts &bull; Data analysis performed with Python/Pandas</p>
        </div>
      </footer>
    </div>
  );
}
