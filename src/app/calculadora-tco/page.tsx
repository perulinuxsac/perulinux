import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import TcoCalculator from "./TcoCalculator";

export const metadata = {
  title: "Calculadora TCO — PeruLinux",
  description: "Calcula el ahorro real al migrar de VMware a Proxmox VE en tu empresa.",
};

export default function CalculadoraTcoPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="bg-[#15161A] border-b border-[#2A2B30] py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-xs uppercase tracking-widest text-[#E8232E] mb-2">Calculadora TCO</div>
            <h1 className="text-4xl font-black mb-3">¿Cuánto ahorras migrando a Proxmox?</h1>
            <p className="text-[#8A8D94] max-w-xl">
              Compara el costo total de propiedad entre VMware vSphere y Proxmox VE a lo largo del tiempo.
            </p>
          </div>
        </section>
        <TcoCalculator />
      </main>
      <Footer />
    </>
  );
}
