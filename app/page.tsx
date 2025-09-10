import Header from "./_components/header/header";
import Card from "./_components/dashboard/card/card";
import { DollarSign, CreditCard, TrendingUp, ArrowUpIcon, ArrowDownIcon } from "lucide-react";
import EntradaSaidaChart from "./_components/dashboard/chart/entradaSaida/entradaSaida";

export default function Home() {
  return (
    <div>
      <Header />
      <main className="p-4 md:p-6 lg:p-8">
        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card
            title="Receita Total"
            value="R$ 328.000"
            icon={DollarSign}
            variationIcon={ArrowUpIcon}
            variationText="+12.5% em relação ao mês anterior"
            variationColor="text-success"
          />

          <Card
            title="Despesas"
            value="R$ 215.000"
            icon={CreditCard}
            variationIcon={ArrowUpIcon}
            variationText="+4.2% em relação ao mês anterior"
            variationColor="text-success"
          />

          <Card
            title="Lucro Líquido"
            value="R$ 113.000"
            icon={TrendingUp}
            variationIcon={ArrowDownIcon}
            variationText="-28.3% em relação ao mês anterior"
            variationColor="text-destructive"
          />

          <Card
            title="Margem de Lucro"
            value="34.5%"
            icon={TrendingUp}
            variationIcon={ArrowUpIcon}
            variationText="+2.1% em relação ao mês anterior"
            variationColor="text-success"
          />
        </section>
        <section className="pt-4">
          <EntradaSaidaChart/>
        </section>
      </main>
    </div>
  );
}
