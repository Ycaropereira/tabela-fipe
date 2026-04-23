"use client";

import { useEffect, useMemo, useState } from "react";

type TipoVeiculo = "carros" | "motos" | "caminhoes";

type Marca = { nome: string; codigo: string };

type ModelosResponse = {
  modelos: { nome: string; codigo: number }[];
  anos: unknown[];
};

type Ano = { nome: string; codigo: string };

type ValorResponse = {
  Valor: string;
  Marca: string;
  Modelo: string;
  AnoModelo: number;
  Combustivel: string;
  CodigoFipe: string;
  MesReferencia: string;
  TipoVeiculo: number;
  SiglaCombustivel: string;
};

function baseUrl(tipo: TipoVeiculo) {
  return `https://parallelum.com.br/fipe/api/v1/${tipo}`;
}

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Falha ao consultar a FIPE.");
  return (await res.json()) as T;
}

export default function FipeLookup() {
  const [tipo, setTipo] = useState<TipoVeiculo>("carros");
  const [marcas, setMarcas] = useState<Marca[]>([]);
  const [marcaCodigo, setMarcaCodigo] = useState<string>("");

  const [modelos, setModelos] = useState<{ nome: string; codigo: number }[]>([]);
  const [modeloCodigo, setModeloCodigo] = useState<string>("");

  const [anos, setAnos] = useState<Ano[]>([]);
  const [anoCodigo, setAnoCodigo] = useState<string>("");

  const [valor, setValor] = useState<ValorResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  const canLoadModelos = useMemo(() => Boolean(marcaCodigo), [marcaCodigo]);
  const canLoadAnos = useMemo(() => Boolean(marcaCodigo && modeloCodigo), [marcaCodigo, modeloCodigo]);
  const canLoadValor = useMemo(
    () => Boolean(marcaCodigo && modeloCodigo && anoCodigo),
    [marcaCodigo, modeloCodigo, anoCodigo]
  );

  useEffect(() => {
    let ignore = false;

    async function run() {
      setLoading(true);
      setError("");
      setValor(null);
      setMarcaCodigo("");
      setModelos([]);
      setModeloCodigo("");
      setAnos([]);
      setAnoCodigo("");

      try {
        const url = `${baseUrl(tipo)}/marcas`;
        const data = await fetchJson<Marca[]>(url);
        if (!ignore) setMarcas(data);
      } catch {
        if (!ignore) setError("Não foi possível carregar as marcas. Tente novamente.");
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    run();
    return () => {
      ignore = true;
    };
  }, [tipo]);

  useEffect(() => {
    let ignore = false;

    async function run() {
      if (!canLoadModelos) return;
      setLoading(true);
      setError("");
      setValor(null);
      setModelos([]);
      setModeloCodigo("");
      setAnos([]);
      setAnoCodigo("");

      try {
        const url = `${baseUrl(tipo)}/marcas/${marcaCodigo}/modelos`;
        const data = await fetchJson<ModelosResponse>(url);
        if (!ignore) setModelos(data.modelos ?? []);
      } catch {
        if (!ignore) setError("Não foi possível carregar os modelos.");
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    run();
    return () => {
      ignore = true;
    };
  }, [tipo, marcaCodigo, canLoadModelos]);

  useEffect(() => {
    let ignore = false;

    async function run() {
      if (!canLoadAnos) return;
      setLoading(true);
      setError("");
      setValor(null);
      setAnos([]);
      setAnoCodigo("");

      try {
        const url = `${baseUrl(tipo)}/marcas/${marcaCodigo}/modelos/${modeloCodigo}/anos`;
        const data = await fetchJson<Ano[]>(url);
        if (!ignore) setAnos(data);
      } catch {
        if (!ignore) setError("Não foi possível carregar os anos disponíveis.");
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    run();
    return () => {
      ignore = true;
    };
  }, [tipo, marcaCodigo, modeloCodigo, canLoadAnos]);

  useEffect(() => {
    let ignore = false;

    async function run() {
      if (!canLoadValor) return;
      setLoading(true);
      setError("");
      setValor(null);

      try {
        const url = `${baseUrl(tipo)}/marcas/${marcaCodigo}/modelos/${modeloCodigo}/anos/${anoCodigo}`;
        const data = await fetchJson<ValorResponse>(url);
        if (!ignore) setValor(data);
      } catch {
        if (!ignore) setError("Não foi possível consultar o valor. Tente novamente.");
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    run();
    return () => {
      ignore = true;
    };
  }, [tipo, marcaCodigo, modeloCodigo, anoCodigo, canLoadValor]);

  return (
    <section className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-zinc-900">Consulta rápida</h2>
      <p className="mt-2 text-sm text-zinc-700">
        Selecione o tipo de veículo, a marca, o modelo e o ano para consultar o preço médio.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-zinc-800">Tipo</span>
          <select
            className="mt-2 w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-zinc-900 shadow-sm outline-none focus:border-sky-400"
            value={tipo}
            onChange={(e) => setTipo(e.target.value as TipoVeiculo)}
          >
            <option value="carros">Carros</option>
            <option value="motos">Motos</option>
            <option value="caminhoes">Caminhões</option>
          </select>
        </label>

        <label className="block">
          <span className="text-sm font-medium text-zinc-800">Marca</span>
          <select
            className="mt-2 w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-zinc-900 shadow-sm outline-none focus:border-sky-400"
            value={marcaCodigo}
            onChange={(e) => setMarcaCodigo(e.target.value)}
          >
            <option value="">Selecione...</option>
            {marcas.map((m) => (
              <option key={m.codigo} value={m.codigo}>
                {m.nome}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-sm font-medium text-zinc-800">Modelo</span>
          <select
            className="mt-2 w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-zinc-900 shadow-sm outline-none focus:border-sky-400"
            value={modeloCodigo}
            onChange={(e) => setModeloCodigo(e.target.value)}
            disabled={!canLoadModelos || modelos.length === 0}
          >
            <option value="">Selecione...</option>
            {modelos.map((m) => (
              <option key={m.codigo} value={String(m.codigo)}>
                {m.nome}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-sm font-medium text-zinc-800">Ano</span>
          <select
            className="mt-2 w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-zinc-900 shadow-sm outline-none focus:border-sky-400"
            value={anoCodigo}
            onChange={(e) => setAnoCodigo(e.target.value)}
            disabled={!canLoadAnos || anos.length === 0}
          >
            <option value="">Selecione...</option>
            {anos.map((a) => (
              <option key={a.codigo} value={a.codigo}>
                {a.nome}
              </option>
            ))}
          </select>
        </label>
      </div>

      {loading ? (
        <p className="mt-5 text-sm text-zinc-600">Carregando...</p>
      ) : error ? (
        <p className="mt-5 text-sm text-rose-700">{error}</p>
      ) : null}

      {valor ? (
        <div className="mt-6 rounded-2xl bg-zinc-50 p-5">
          <p className="text-sm text-zinc-700">
            <span className="font-semibold text-zinc-900">{valor.Marca}</span> — {valor.Modelo}
          </p>
          <p className="mt-2 text-3xl font-bold text-zinc-900">{valor.Valor}</p>
          <div className="mt-3 grid gap-1 text-sm text-zinc-700">
            <p>
              <span className="font-medium text-zinc-900">Ano:</span> {valor.AnoModelo} ({valor.Combustivel})
            </p>
            <p>
              <span className="font-medium text-zinc-900">Mês de referência:</span> {valor.MesReferencia}
            </p>
            <p>
              <span className="font-medium text-zinc-900">Código FIPE:</span> {valor.CodigoFipe}
            </p>
          </div>
        </div>
      ) : null}

      <p className="mt-6 text-xs text-zinc-500">
        Referência de preço médio. Valores podem variar conforme região, conservação e acessórios.
      </p>
    </section>
  );
}
