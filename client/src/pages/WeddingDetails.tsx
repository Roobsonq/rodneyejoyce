import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { MapPin, Clock, Calendar, ArrowLeft } from "lucide-react";

export default function WeddingDetails() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-[#2D5016] hover:opacity-80 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar
          </button>
          <div className="text-2xl font-serif font-bold text-[#2D5016]">
            Rodney & Joyce
          </div>
          <div className="w-20"></div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-serif font-light text-gray-900 mb-4">
              Detalhes do Casamento
            </h1>
            <p className="text-xl text-gray-600">
              Tudo que você precisa saber sobre nosso grande dia
            </p>
          </div>

          {/* Wedding Details Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Date */}
            <div className="bg-gradient-to-br from-[#2D5016] to-[#1F3810] text-white p-8 rounded-lg shadow-lg">
              <div className="flex items-center gap-4 mb-4">
                <Calendar className="w-8 h-8" />
                <h3 className="text-xl font-serif">Data</h3>
              </div>
              <p className="text-3xl font-light font-serif">13 de Dezembro</p>
              <p className="text-gray-200 mt-2">2025</p>
            </div>

            {/* Time */}
            <div className="bg-gradient-to-br from-[#2D5016] to-[#1F3810] text-white p-8 rounded-lg shadow-lg">
              <div className="flex items-center gap-4 mb-4">
                <Clock className="w-8 h-8" />
                <h3 className="text-xl font-serif">Horário</h3>
              </div>
              <p className="text-3xl font-light font-serif">18h30</p>
              <p className="text-gray-200 mt-2">Pontualmente</p>
            </div>

            {/* Location */}
            <div className="bg-gradient-to-br from-[#2D5016] to-[#1F3810] text-white p-8 rounded-lg shadow-lg">
              <div className="flex items-center gap-4 mb-4">
                <MapPin className="w-8 h-8" />
                <h3 className="text-xl font-serif">Local</h3>
              </div>
              <p className="text-lg font-light">Montes Claros</p>
              <p className="text-gray-200 mt-2">Minas Gerais</p>
            </div>
          </div>

          {/* Address Details */}
          <div className="bg-gray-50 p-8 rounded-lg mb-16">
<h2 className="text-2xl font-[Playfair_Display] font-bold text-black mb-4 tracking-wide">
              Endereço da Cerimônia
            </h2>
            <div className="space-y-2 text-gray-700">
              <p className="text-lg">Av Cel Prates, 276</p>
              <p className="text-lg">Centro, Montes Claros - MG</p>
              <p className="text-lg">CEP: Consulte o convite</p>
            </div>
            <div className="mt-6">
              <a
                href="https://maps.app.goo.gl/fBJk1vzgGoP2omxg8"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Button className="bg-[#2D5016] hover:bg-[#1F3810] text-white">
                  Ver no Mapa
                </Button>
              </a>
            </div>
          </div>
 {/* Address Details */}
          <div className="bg-gray-50 p-8 rounded-lg mb-16">
            <h2 className="text-2xl font-[Playfair_Display] font-bold text-black mb-4 tracking-wide">

              Endereço da recepção (Coliseum Eventos)
            </h2>
            <div className="space-y-2 text-gray-700">
              <p className="text-lg">Rua Justiniano costa, 664</p>
              <p className="text-lg">Planalto, Montes Claros - MG</p>
              <p className="text-lg">CEP: Consulte o convite</p>
            </div>
            <div className="mt-6">
              <a
                href="https://maps.app.goo.gl/S9e7KH1Kns7cTcmb8"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Button className="bg-[#2D5016] hover:bg-[#1F3810] text-white">
                  Ver no Mapa
                </Button>
              </a>
            </div>
          </div>
          {/* Dress Code */}
          <div className="bg-gradient-to-r from-[#2D5016]/10 to-[#4A7C2E]/10 p-8 rounded-lg mb-16">
<h2 className="text-2xl font-[Playfair_Display] font-bold text-black mb-4 tracking-wide">
              Código de Vestuário
            </h2>
<p className="text-1xl font-[Playfair_Display] font-bold text-black mb-4 tracking-wide">
              Traje Formal - Recomendamos roupas elegantes e sofisticadas.
            </p>
            <p className="text-gray-600">
              Homens: Terno ou blazer com calça social
              <br />
              Mulheres: Vestido elegante ou conjunto formal
            </p>
          </div>

          {/* Important Information */}
          <div className="space-y-6 mb-16">
            <div>
<h3 className="text-2xl font-[Playfair_Display] font-bold text-black mb-3 tracking-wide">
                Confirmação de Presença
              </h3>
              <p className="text-gray-700">
                Por favor, confirme sua presença até 30 de Novembro através do formulário de RSVP.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-[Playfair_Display] font-bold text-black mb-3 tracking-wide">

                Lista de Presentes
              </h3>
              <p className="text-gray-700">
                Você pode escolher um presente da nossa lista de presentes durante o processo de confirmação.
              </p>
            </div>

            <div>
<h3 className="text-2xl font-[Playfair_Display] font-bold text-black mb-3 tracking-wide">
                Dúvidas?
              </h3>
              <p className="text-gray-700">
                Entre em contato conosco:{" "}
                <a
                  href="mailto:rodneyqueiroz8@hotmail.com"
                  className="text-[#2D5016] hover:underline font-semibold"
                >
                  Whatsapp: (38) 99168-7400
                </a>
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => navigate("/rsvp")}
              className="bg-[#2D5016] hover:bg-[#1F3810] text-white px-8 py-6 text-lg rounded-lg"
            >
              Confirmar Presença
            </Button>
            <Button
              onClick={() => navigate("/gifts")}
              variant="outline"
              className="border-[#2D5016] text-[#2D5016] hover:bg-[#2D5016] hover:text-white px-8 py-6 text-lg rounded-lg"
            >
              Ver Lista de Presentes
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-2">Rodney & Joyce</p>
          <p className="text-sm">06 de Dezembro de 2025</p>
        </div>
      </footer>
    </div>
  );
}
