"use client";
import { useState } from "react";
import Link from "next/link";

function fmt(n: number) {
  return "$ " + Math.round(n).toLocaleString("en-US");
}

export default function TcoCalculator() {
  const [hosts, setHosts] = useState(10);
  const [sockets, setSockets] = useState(2);
  const [years, setYears] = useState(3);
  const [managed, setManaged] = useState(false);

  const vmLic = hosts * sockets * 1330 * years;
  const vmSup = hosts * 320 * years;
  const vmTotal = vmLic + vmSup;

  const pxLic = hosts * sockets * 125 * years;
  const pxImpl = 18000 + hosts * 1200;
  const pxMgmt = managed ? hosts * 600 * years : 0;
  const pxTotal = pxLic + pxImpl + pxMgmt;

  const savings = vmTotal - pxTotal;
  const pct = Math.round((savings / vmTotal) * 100);
  const payback = Math.ceil(pxImpl / ((vmTotal - pxLic - pxMgmt) / (years * 12)));

  const vmBar = 100;
  const pxBar = Math.round((pxTotal / vmTotal) * 100);

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Input panel */}
        <div className="bg-[#15161A] border border-[#2A2B30] rounded-xl p-8 space-y-8">
          <h2 className="font-bold text-lg">Parámetros</h2>

          <SliderField
            label="Hosts físicos"
            value={hosts}
            min={2} max={80}
            onChange={setHosts}
            display={`${hosts} hosts`}
          />
          <SliderField
            label="Sockets por host"
            value={sockets}
            min={1} max={4}
            onChange={setSockets}
            display={`${sockets} socket${sockets > 1 ? "s" : ""}`}
          />
          <SliderField
            label="Período de análisis"
            value={years}
            min={1} max={7}
            onChange={setYears}
            display={`${years} año${years > 1 ? "s" : ""}`}
          />

          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={managed}
              onChange={(e) => setManaged(e.target.checked)}
              className="w-4 h-4 accent-[#E8232E]"
            />
            <div>
              <div className="text-sm font-medium group-hover:text-white transition-colors">Incluir servicios gestionados</div>
              <div className="text-xs text-[#8A8D94]">NOC 24/7 + soporte proactivo PeruLinux</div>
            </div>
          </label>
        </div>

        {/* Results panel */}
        <div className="bg-white text-[#0B0B0D] rounded-xl p-8">
          <div className="text-sm text-[#8A8D94] mb-1">Ahorro estimado en {years} año{years > 1 ? "s" : ""}</div>
          <div className="text-5xl font-black text-[#E8232E] mb-1">{fmt(savings)}</div>
          <div className="text-sm text-[#8A8D94] mb-8">{pct}% de reducción en TCO</div>

          {/* Bar chart */}
          <div className="space-y-3 mb-8">
            {[
              { label: "VMware vSphere", pct: vmBar, total: vmTotal, color: "#6B7280" },
              { label: "Proxmox VE", pct: pxBar, total: pxTotal, color: "#E8232E" },
            ].map((b) => (
              <div key={b.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#0B0B0D] font-medium">{b.label}</span>
                  <span className="text-[#8A8D94]">{fmt(b.total)}</span>
                </div>
                <div className="h-6 bg-gray-100 rounded overflow-hidden">
                  <div
                    className="h-full rounded transition-all duration-500"
                    style={{ width: `${b.pct}%`, backgroundColor: b.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Breakdown table */}
          <table className="w-full text-xs mb-8">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 text-[#8A8D94] font-medium">Concepto</th>
                <th className="text-right py-2 text-[#8A8D94] font-medium">VMware</th>
                <th className="text-right py-2 text-[#8A8D94] font-medium">Proxmox</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="py-2">Licencias</td>
                <td className="text-right">{fmt(vmLic)}</td>
                <td className="text-right text-[#E8232E]">{fmt(pxLic)}</td>
              </tr>
              <tr>
                <td className="py-2">Soporte anual</td>
                <td className="text-right">{fmt(vmSup)}</td>
                <td className="text-right text-[#E8232E]">—</td>
              </tr>
              <tr>
                <td className="py-2">Implementación</td>
                <td className="text-right">—</td>
                <td className="text-right text-[#E8232E]">{fmt(pxImpl)}</td>
              </tr>
              {managed && (
                <tr>
                  <td className="py-2">Servicios gestionados</td>
                  <td className="text-right">—</td>
                  <td className="text-right text-[#E8232E]">{fmt(pxMgmt)}</td>
                </tr>
              )}
              <tr className="border-t-2 border-gray-300 font-bold">
                <td className="py-2">Total</td>
                <td className="text-right">{fmt(vmTotal)}</td>
                <td className="text-right text-[#E8232E]">{fmt(pxTotal)}</td>
              </tr>
            </tbody>
          </table>

          {/* Mini stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { n: `${payback}m`, l: "Retorno inversión" },
              { n: `${pct}%`, l: "Reducción TCO" },
              { n: `${hosts * sockets}`, l: "Sockets totales" },
            ].map(({ n, l }) => (
              <div key={l} className="bg-gray-50 rounded p-3 text-center">
                <div className="text-xl font-black text-[#E8232E]">{n}</div>
                <div className="text-xs text-[#8A8D94] mt-0.5">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-10 bg-[#15161A] border border-[#2A2B30] rounded-xl p-8 text-center">
        <h3 className="text-xl font-bold mb-2">¿Listo para migrar?</h3>
        <p className="text-[#8A8D94] text-sm mb-5">
          Nuestro equipo valida el cálculo con un análisis gratuito de tu entorno actual.
        </p>
        <Link href="/#contacto" className="inline-block bg-[#E8232E] hover:bg-[#C41D27] text-white px-8 py-3 rounded font-semibold transition-colors">
          Solicitar análisis gratuito →
        </Link>
      </div>
    </section>
  );
}

function SliderField({
  label, value, min, max, onChange, display,
}: {
  label: string; value: number; min: number; max: number;
  onChange: (v: number) => void; display: string;
}) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-2">
        <span className="text-[#8A8D94]">{label}</span>
        <span className="font-mono font-bold text-[#E8232E]">{display}</span>
      </div>
      <input
        type="range" min={min} max={max} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[#E8232E] cursor-pointer"
      />
      <div className="flex justify-between text-xs text-[#8A8D94] mt-1">
        <span>{min}</span><span>{max}</span>
      </div>
    </div>
  );
}
