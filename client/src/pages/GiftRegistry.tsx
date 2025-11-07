import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { ArrowLeft, Gift, Check } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function GiftRegistry() {
  const [, navigate] = useLocation();
  const giftsQuery = trpc.wedding.gifts.list.useQuery();

  const gifts = giftsQuery.data || [];
  const selectedCount = gifts.filter((g) => g.isSelected).length;
  const availableCount = gifts.filter((g) => !g.isSelected).length;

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
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-serif font-light text-gray-900 mb-4">
              Lista de Presentes
            </h1>
            <p className="text-xl text-gray-600">
              Escolha um presente especial para nos acompanhar neste momento
            </p>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-gradient-to-br from-[#2D5016] to-[#1F3810] text-white p-6 rounded-lg text-center">
              <p className="text-sm text-gray-200 mb-2">Total de Presentes</p>
              <p className="text-4xl font-light font-serif">{gifts.length}</p>
            </div>
            <div className="bg-gradient-to-br from-green-600 to-green-700 text-white p-6 rounded-lg text-center">
              <p className="text-sm text-gray-100 mb-2">Já Escolhidos</p>
              <p className="text-4xl font-light font-serif">{selectedCount}</p>
            </div>
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-6 rounded-lg text-center">
              <p className="text-sm text-gray-100 mb-2">Disponíveis</p>
              <p className="text-4xl font-light font-serif">{availableCount}</p>
            </div>
          </div>

          {/* Gifts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {giftsQuery.isLoading ? (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-600">Carregando presentes...</p>
              </div>
            ) : gifts.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-600">Nenhum presente disponível</p>
              </div>
            ) : (
              gifts.map((gift) => (
                <div
                  key={gift.id}
                  className={`p-6 rounded-lg border-2 transition ${
                    gift.isSelected
                      ? "border-gray-300 bg-gray-50 opacity-60"
                      : "border-gray-200 bg-white hover:border-[#2D5016] hover:shadow-lg"
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <Gift
                      className={`w-6 h-6 ${
                        gift.isSelected
                          ? "text-gray-400"
                          : "text-[#2D5016]"
                      }`}
                    />
                    {gift.isSelected && (
                      <div className="flex items-center gap-2 text-green-600">
                        <Check className="w-5 h-5" />
                        <span className="text-sm font-semibold">Escolhido</span>
                      </div>
                    )}
                  </div>

                  <h3 className="text-lg font-serif font-light text-gray-900 mb-3 line-clamp-3">
                    {gift.name}
                  </h3>

                  {gift.isSelected && gift.selectedByGuestName && (
                    <p className="text-sm text-gray-600 mb-3">
                      Escolhido por:{" "}
                      <span className="font-semibold">
                        {gift.selectedByGuestName}
                      </span>
                    </p>
                  )}

                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-500">
                      {gift.isSelected
                        ? "Este presente já foi escolhido"
                        : "Disponível para escolher"}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-[#2D5016]/10 to-[#4A7C2E]/10 p-8 rounded-lg text-center space-y-4">
            <h2 className="text-2xl font-serif font-light text-gray-900">
              Gostou de algum presente?
            </h2>
            <p className="text-gray-700 mb-6">
              Confirme sua presença e escolha o presente que deseja presentear!
            </p>
            <Button
              onClick={() => navigate("/rsvp")}
              className="bg-[#2D5016] hover:bg-[#1F3810] text-white px-8 py-3 rounded-lg"
            >
              Confirmar Presença e Escolher Presente
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-2">Rodney & Joyce</p>
          <p className="text-sm">13 de Dezembro de 2025</p>
        </div>
      </footer>
    </div>
  );
}
