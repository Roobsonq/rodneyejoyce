import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { ChevronRight, Heart } from "lucide-react";

function getTimeRemaining(endTime: Date) {
  const total = endTime.getTime() - new Date().getTime();
  const seconds = Math.floor((total / 1000) % 60);
  const minutes = Math.floor((total / 1000 / 60) % 60);
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  const days = Math.floor(total / (1000 * 60 * 60 * 24));
  return { total, days, hours, minutes, seconds };
}

export default function Home() {
  const [, navigate] = useLocation();
  const weddingDate = new Date("2025-12-13T18:30:00");
  const [timeLeft, setTimeLeft] = useState(getTimeRemaining(weddingDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining(weddingDate));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* ===== NAVBAR ===== */}
      <nav className="sticky top-0 z-50 bg-[#54582f] shadow-md text-[#f8fbca]">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl md:text-3xl font-[Playfair_Display] font-bold tracking-wide">
            Rodney <span className="text-[#bec092]">&amp;</span> Joyce
          </div>

          <div className="hidden sm:flex gap-6 items-center text-base">
            <button
              onClick={() => navigate("/")}
              className="hover:text-white hover:underline underline-offset-4 transition"
            >
              Início
            </button>
            <button
              onClick={() => navigate("/wedding-details")}
              className="hover:text-white hover:underline underline-offset-4 transition"
            >
              Detalhes
            </button>
            <button
              onClick={() => navigate("/rsvp")}
              className="hover:text-white hover:underline underline-offset-4 transition"
            >
              Confirmação
            </button>
            <button
              onClick={() => navigate("/gifts")}
              className="hover:text-white hover:underline underline-offset-4 transition"
            >
              Presentes
            </button>
          </div>
        </div>
      </nav>

      {/* ===== CONTEÚDO PRINCIPAL ===== */}
      <div className="w-full bg-white">
        {/* ===== CONTAGEM REGRESSIVA ===== */}
        <div className="container mx-auto px-4 pt-8 pb-4 text-center">
          <h2 className="text-2xl md:text-3xl font-[Playfair_Display] text-[#272b00] mb-4">
            Contagem Regressiva para o Grande Dia 💍
          </h2>
          <div className="flex justify-center gap-10 md:gap-16 text-gray-900">
            {[
              { label: "DIAS", value: timeLeft.days },
              { label: "HORAS", value: timeLeft.hours },
              { label: "MINUTOS", value: timeLeft.minutes },
              { label: "SEGUNDOS", value: timeLeft.seconds },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl md:text-6xl font-bold">
                  {Math.max(item.value, 0)}
                </div>
                <div className="text-xs md:text-sm mt-2 tracking-widest text-[#54582f] uppercase">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ===== HERO SECTION ===== */}
        <section className="w-full">
          <div className="container mx-auto px-4 pb-16 pt-8 md:pb-20">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* ===== LADO ESQUERDO (Texto) ===== */}
              <div className="space-y-6">
                <p className="text-[#272b00] font-[Playfair_Display] font-semibold text-lg">
                  Nos Alegra Convidá-lo
                </p>
                <h1 className="text-5xl md:text-6xl font-serif font-light text-[#272b00]">
                  Rodney & Joyce
                </h1>
                <p className="text-xl text-[#54582f] font-light">
                  Celebrando o amor e a união
                </p>

                <div className="space-y-4 pt-4">
                  <div className="flex items-center gap-3 text-black">
                    <Heart className="w-6 h-6 text-[#272b00]" />
                    <span className="text-2xl font-[Poppins] font-semibold">
                      13 de Dezembro de 2025
                    </span>
                  </div>
                  <p className="text-2xl font-[Poppins] font-semibold">18h30</p>
                  <p className="text-2xl font-[Poppins] font-semibold">
                    Montes Claros - MG
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-8">
                  <Button
                    onClick={() => navigate("/wedding-details")}
                    className="bg-[#272b00] hover:bg-[#1b1f00] text-white px-8 py-6 text-lg rounded-lg flex items-center gap-2"
                  >
                    Saiba Mais <ChevronRight className="w-5 h-5" />
                  </Button>
                  <Button
                    onClick={() => navigate("/rsvp")}
                    variant="outline"
                    className="border-[#54582f] text-[#54582f] hover:bg-[#54582f] hover:text-white px-8 py-6 text-lg rounded-lg"
                  >
                    Confirmar Presença
                  </Button>
                </div>
              </div>

              {/* ===== LADO DIREITO (Foto) ===== */}
              <div className="flex justify-center md:justify-end">
                <div className="bg-white rounded-2xl shadow-lg p-3 md:p-5">
                  <div className="relative aspect-[3/4] md:h-[34rem] rounded-xl overflow-hidden shadow-md border border-[#eaeaea]">
                    <img
                      src="/wedding-hero.jpg"
                      alt="Rodney & Joyce"
                      className="w-full h-full object-cover object-center"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://images.unsplash.com/photo-1519741497674-611481863552?w=900&h=1200&fit=crop";
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ===== FOOTER ===== */}
      <footer className="bg-[#272b00] text-[#f8fbca] py-8 text-center">
        <p className="mb-2 text-lg font-[Playfair_Display]">
          Rodney & Joyce
        </p>
        <p className="text-sm opacity-80">
          13 de Dezembro de 2025 — Montes Claros - MG
        </p>
      </footer>
    </div>
  );
}
