import Link from "next/link";
import FipeLookup from "./FipeLookup";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-sky-100">
      <div className="mx-auto w-full max-w-6xl px-4 py-10">
        <header className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
            Tabela FIPE (Consulta Rápida)
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-zinc-700">
            Consulte o preço médio de <span className="font-semibold">carros</span>,{" "}
            <span className="font-semibold">motos</span> e <span className="font-semibold">caminhões</span>.
            Selecione marca, modelo e ano para ver o valor de referência.
          </p>
        </header>

        <div className="mt-10">
          <FipeLookup />
        </div>

        <section className="mt-10 rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-zinc-900">Perguntas frequentes</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold text-zinc-900">O que é a Tabela FIPE?</h3>
              <p className="mt-2 text-sm text-zinc-700 leading-relaxed">
                É uma referência de preço médio de veículos no mercado brasileiro. Serve como
                parâmetro para negociações e avaliações.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-900">O valor FIPE é o preço real de venda?</h3>
              <p className="mt-2 text-sm text-zinc-700 leading-relaxed">
                Não necessariamente. O preço final pode variar por região, conservação,
                quilometragem, cor, acessórios e demanda.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-900">Qual mês de referência usar?</h3>
              <p className="mt-2 text-sm text-zinc-700 leading-relaxed">
                Em geral, o mês mais recente é o mais útil para negociações atuais. Para análises
                históricas, compare diferentes meses.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-900">Este site é oficial?</h3>
              <p className="mt-2 text-sm text-zinc-700 leading-relaxed">
                Não. É uma ferramenta informativa. Para validações formais, consulte fontes oficiais.
              </p>
            </div>
          </div>

          <p className="mt-6 text-sm text-zinc-700">
            Links úteis:
            <span className="ml-2">
              <Link className="text-sky-700 hover:underline" href="/privacidade">
                Privacidade
              </Link>
              <span className="px-2 text-zinc-400">·</span>
              <Link className="text-sky-700 hover:underline" href="/termos">
                Termos
              </Link>
              <span className="px-2 text-zinc-400">·</span>
              <Link className="text-sky-700 hover:underline" href="/contato">
                Contato
              </Link>
            </span>
          </p>
        </section>
      </div>
    </div>
  );
}
