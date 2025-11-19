import {
  TrendingUp,
  Banknote,
  BarChart3,
  Gauge,
  LineChart,
  PieChart,
  ShieldCheck,
} from "lucide-react";
import {
  creditQuality2024,
  financialSnapshots,
  fundingStructure2024,
  strategicInitiatives,
} from "@/data/financials";
import { MetricCard } from "@/components/MetricCard";
import { TrendChart } from "@/components/TrendChart";
import { CreditQualityChart } from "@/components/CreditQualityChart";
import { FundingChart } from "@/components/FundingChart";
import {
  buildGrowthMetrics,
  buildProfitabilitySummary,
  buildRatioDeepDive,
} from "@/lib/metrics";

export default function Home() {
  const growthMetrics = buildGrowthMetrics(financialSnapshots);
  const ratioDeepDive = buildRatioDeepDive(financialSnapshots);
  const profitability = buildProfitabilitySummary(financialSnapshots);
  const latest = financialSnapshots[financialSnapshots.length - 1];

  return (
    <div className="min-h-screen bg-slate-950">
      <main className="mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-24 pt-20 text-slate-100">
        <section className="grid gap-10 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900/60 to-slate-800 p-10 shadow-lg ring-1 ring-slate-800">
          <div className="flex flex-col gap-4">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-cyan-300">
              Cooperativa Hermes Gaibor · Ecuador
            </span>
            <h1 className="text-4xl font-semibold leading-tight text-slate-50 md:text-5xl">
              Análisis integral de indicadores financieros 2020-2024
            </h1>
            <p className="max-w-3xl text-lg text-slate-300">
              Evaluación de desempeño financiero, calidad de cartera, estructura
              de fondeo y prioridades estratégicas de la Cooperativa de Ahorro y
              Crédito Hermes Gaibor, con foco en sostenibilidad, rentabilidad y
              resiliencia post pandemia.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-4">
            <MetricCard
              title="Activos 2024"
              value={`$${(latest.assets / 1_000_000).toFixed(1)} MM`}
              description="Expansión del 60% respecto a 2020 con balance diversificado."
              trend="up"
              icon={BarChart3}
              tone="positive"
            />
            <MetricCard
              title="Cartera 2024"
              value={`$${(latest.loanPortfolio / 1_000_000).toFixed(1)} MM`}
              description="Mayor penetración en microempresa y consumo responsable."
              trend="up"
              icon={TrendingUp}
            />
            <MetricCard
              title="Morosidad"
              value={`${latest.delinquencyRate.toFixed(1)}%`}
              description="Descenso paulatino respaldado por provisiones amplias."
              trend="down"
              icon={ShieldCheck}
              tone="positive"
            />
            <MetricCard
              title="Liquidez"
              value={`${latest.liquidityRatio.toFixed(1)}%`}
              description="Gestión prudente manteniendo colchones sobre mínimo regulatorio."
              trend="down"
              icon={Gauge}
            />
          </div>
        </section>

        <section className="grid gap-8 rounded-3xl border border-slate-800 bg-slate-900/60 p-10 shadow-lg backdrop-blur">
          <header className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-slate-50">
                Evolución del balance
              </h2>
              <p className="text-sm text-slate-400">
                Crecimiento compuesto de activos, cartera y depósitos (millones
                de USD).
              </p>
            </div>
          </header>
          <TrendChart snapshots={financialSnapshots} />
          <div className="grid gap-4 md:grid-cols-2">
            {growthMetrics.map((metric) => (
              <MetricCard
                key={metric.title}
                title={metric.title}
                value={metric.value}
                description={metric.description}
                trend={metric.trend}
                icon={LineChart}
              />
            ))}
          </div>
        </section>

        <section className="grid gap-8 rounded-3xl border border-slate-800 bg-slate-900/60 p-10 shadow-lg backdrop-blur">
          <header className="flex flex-col gap-2">
            <h2 className="text-2xl font-semibold text-slate-50">
              Calidad de cartera 2024
            </h2>
            <p className="text-sm text-slate-400">
              Seguimiento mensual a morosidad, cobertura y reestructuras
              posteriores a la fase de recuperación económica.
            </p>
          </header>
          <CreditQualityChart data={creditQuality2024} />
          <div className="grid gap-4 md:grid-cols-2">
            {ratioDeepDive.map((item) => (
              <MetricCard
                key={item.title}
                title={item.title}
                value={item.current}
                description={`${item.insight} Variación ${item.change}.`}
                trend={item.trend}
                icon={ShieldCheck}
                tone={item.tone}
              />
            ))}
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl border border-slate-800 bg-slate-900/60 p-10 shadow-lg backdrop-blur md:grid-cols-[3fr_2fr]">
          <div className="flex flex-col gap-6">
            <header>
              <h2 className="text-2xl font-semibold text-slate-50">
                Rentabilidad y eficiencia
              </h2>
              <p className="text-sm text-slate-400">
                Indicadores calculados con base en saldos promedio 2023-2024.
              </p>
            </header>
            <div className="grid gap-4 sm:grid-cols-3">
              <MetricCard
                title="ROA"
                value={`${profitability.roa.toFixed(2)}%`}
                description="Por encima del promedio cooperativo (1,5%-2,5%)."
                trend="up"
                icon={BarChart3}
                tone="positive"
              />
              <MetricCard
                title="ROE"
                value={`${profitability.roe.toFixed(2)}%`}
                description="Retorno atractivo al socio con sólido respaldo patrimonial."
                trend="up"
                icon={Banknote}
                tone="positive"
              />
              <MetricCard
                title="Margen financiero"
                value={`${profitability.margin.toFixed(1)}%`}
                description="Estabilidad de spreads pese a la competencia por depósitos."
                trend="flat"
                icon={Gauge}
              />
            </div>
            <article className="rounded-2xl border border-cyan-500/40 bg-cyan-500/10 p-6 text-sm leading-6 text-cyan-100">
              {profitability.commentary}
            </article>
          </div>
          <div className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-950/60 p-6">
            <div className="flex items-center gap-3">
              <PieChart className="h-6 w-6 text-slate-300" />
              <h3 className="text-lg font-semibold text-slate-50">
                Estructura de fondeo 2024
              </h3>
            </div>
            <p className="text-sm text-slate-400">
              Concentración saludable en depósitos a plazo y aportes de socios
              que sostienen la expansión crediticia sin comprometer liquidez.
            </p>
            <FundingChart data={fundingStructure2024} />
            <ul className="space-y-2 text-sm text-slate-300">
              {fundingStructure2024.map((item) => (
                <li key={item.source} className="flex justify-between">
                  <span>{item.source}</span>
                  <span className="font-semibold">{item.percentage}%</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl border border-slate-800 bg-slate-900/60 p-10 shadow-lg backdrop-blur">
          <header className="flex flex-col gap-2">
            <h2 className="text-2xl font-semibold text-slate-50">
              Prioridades estratégicas 2025
            </h2>
            <p className="text-sm text-slate-400">
              Iniciativas clave para consolidar el crecimiento sostenible y
              defender la posición competitiva de la cooperativa.
            </p>
          </header>
          <div className="grid gap-4 md:grid-cols-2">
            {strategicInitiatives.map((initiative) => (
              <article
                key={initiative.title}
                className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-950/60 p-6"
              >
                <h3 className="text-lg font-semibold text-slate-100">
                  {initiative.title}
                </h3>
                <p className="text-sm text-slate-300">
                  <strong className="text-slate-100">Enfoque:</strong>{" "}
                  {initiative.focus}
                </p>
                <p className="text-sm text-slate-300">
                  <strong className="text-slate-100">Impacto esperado:</strong>{" "}
                  {initiative.impact}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
