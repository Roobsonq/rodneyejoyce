import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { Heart, Mail, CheckCircle2 } from "lucide-react";

export default function Confirmation() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex flex-col">
      {/* Main Content */}
      <div className="flex-1 container mx-auto px-4 py-16 md:py-24 flex items-center justify-center">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          {/* Success Icon */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-green-200 rounded-full blur-2xl opacity-50"></div>
              <CheckCircle2 className="w-24 h-24 text-green-600 relative" />
            </div>
          </div>

          {/* Main Message */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-serif font-light text-gray-900">
              Obrigado!
            </h1>
            <p className="text-2xl text-gray-700 font-light">
              Sua presença foi confirmada com sucesso
            </p>
          </div>

          {/* Details */}
          <div className="bg-white border-2 border-green-200 rounded-lg p-8 space-y-6">
            <div className="flex items-center justify-center gap-3 text-lg text-gray-700">
              <Mail className="w-6 h-6 text-green-600" />
              <span>Um e-mail de confirmação foi enviado para você</span>
            </div>

            <div className="space-y-4 text-left bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 text-lg">
                O que acontece agora?
              </h3>
              <ol className="space-y-3 text-gray-700">
                <li className="flex gap-3">
                  <span className="font-semibold text-green-600 min-w-fit">1.</span>
                  <span>
                    Você receberá um e-mail com os detalhes da sua confirmação
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-green-600 min-w-fit">2.</span>
                  <span>
                    Guarde o e-mail com as informações do local e horário
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-green-600 min-w-fit">3.</span>
                  <span>
                    Compareça no dia 13 de Dezembro às 18h30 com alegria!
                  </span>
                </li>
              </ol>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-blue-900">
                <span className="font-semibold">Dúvidas?</span> Entre em contato
                conosco em{" "}
                <a
                  href="mailto:rodneyqueiroz8@hotmail.com"
                  className="text-blue-600 hover:underline font-semibold"
                >
                  Whatsapp: (38) 99168-7400
                </a>
              </p>
            </div>
          </div>

          {/* Closing Message */}
          <div className="space-y-4">
            <div className="flex justify-center gap-2">
              <Heart className="w-6 h-6 text-[#2D5016]" />
              <Heart className="w-6 h-6 text-[#2D5016]" />
              <Heart className="w-6 h-6 text-[#2D5016]" />
            </div>
            <p className="text-xl text-gray-700 font-light">
              Mal podemos esperar para celebrar com você!
            </p>
            <p className="text-lg text-gray-600">
              Rodney & Joyce
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button
              onClick={() => navigate("/")}
              className="bg-[#2D5016] hover:bg-[#1F3810] text-white px-8 py-3 rounded-lg"
            >
              Voltar ao Início
            </Button>
            <Button
              onClick={() => navigate("/gifts")}
              variant="outline"
              className="border-[#2D5016] text-[#2D5016] hover:bg-[#2D5016] hover:text-white px-8 py-3 rounded-lg"
            >
              Ver Lista de Presentes
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-2">Rodney & Joyce</p>
          <p className="text-sm">13 de Dezembro de 2025</p>
        </div>
      </footer>
    </div>
  );
}
