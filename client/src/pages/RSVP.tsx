import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { ArrowLeft, Search, AlertCircle, CheckCircle2 } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function RSVP() {
  const [, navigate] = useLocation();
  const [step, setStep] = useState<"search" | "select" | "confirm">("search");
  const [guestName, setGuestName] = useState("");
  const [selectedGiftId, setSelectedGiftId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [foundGuest, setFoundGuest] = useState<any>(null); // novo estado para guardar o convidado encontrado

  // Fetch guest
  const findGuestQuery = trpc.wedding.rsvp.findGuest.useQuery(
    { name: guestName },
    { enabled: false }
  );
  const giftsQuery = trpc.wedding.gifts.list.useQuery();
  const confirmRsvpMutation = trpc.wedding.rsvp.confirm.useMutation();

  const handleSearchGuest = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!guestName.trim()) {
      setError("Por favor, digite seu nome");
      return;
    }

    try {
      const result = await findGuestQuery.refetch();
      if (result.data) {
        setFoundGuest(result.data); // salva o convidado retornado do banco
        setStep("select");
      } else {
        setError("Convidado não encontrado na lista");
      }
    } catch (err: any) {
      setError(err.message || "Erro ao buscar convidado");
    }
  };

  const handleConfirmRsvp = async () => {
    setError("");

    try {
      const result = await confirmRsvpMutation.mutateAsync({
        guestName,
        giftId: selectedGiftId,
      });

      if (result.success) {
        setSuccessMessage(
          selectedGiftId
            ? `Presença confirmada! Você escolheu: ${result.confirmation.giftName}`
            : "Presença confirmada com sucesso!"
        );
        setStep("confirm");
        setTimeout(() => {
          navigate("/confirmation");
        }, 2000);
      }
    } catch (err: any) {
      setError(err.message || "Erro ao confirmar RSVP");
    }
  };

  const gifts = giftsQuery.data || [];
  const availableGifts = gifts.filter((g) => !g.isSelected);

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
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-serif font-light text-gray-900 mb-4">
              Confirme sua Presença
            </h1>
            <p className="text-xl text-gray-600">
              Preencha o formulário abaixo para confirmar sua presença
            </p>
          </div>

          {/* Step 1: Search Guest */}
          {step === "search" && (
            <div className="bg-gray-50 p-8 rounded-lg">
              <form onSubmit={handleSearchGuest} className="space-y-6">
                <div>
                  <label className="block text-lg font-serif font-light text-gray-900 mb-3">
                    Qual é o seu nome?
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Digite seu nome"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2D5016]"
                    />
                    <Search className="absolute right-4 top-3.5 w-5 h-5 text-gray-400" />
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    Digite seu nome como aparece no convite
                  </p>
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <p className="text-red-800">{error}</p>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={findGuestQuery.isFetching}
                  className="w-full bg-[#2D5016] hover:bg-[#1F3810] text-white py-3 text-lg rounded-lg"
                >
                  {findGuestQuery.isFetching ? "Buscando..." : "Continuar"}
                </Button>
              </form>
            </div>
          )}

          {/* Step 2: Select Gift */}
          {step === "select" && (
            <div className="space-y-8">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-green-900">
                    Convidado encontrado!
                  </p>
                  <p className="text-green-800">
                    Bem-vindos, {foundGuest?.name || guestName}!
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 p-8 rounded-lg">
                <h2 className="text-2xl font-serif font-light text-gray-900 mb-6">
                  Escolha um Presente (Obrigatório)
                </h2>

                {availableGifts.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-600">
                      Desculpe, todos os presentes já foram escolhidos.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {availableGifts.map((gift) => (
                      <label
                        key={gift.id}
                        className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#2D5016] hover:bg-white transition"
                      >
                        <input
                          type="radio"
                          name="gift"
                          value={gift.id}
                          checked={selectedGiftId === gift.id}
                          onChange={(e) =>
                            setSelectedGiftId(parseInt(e.target.value))
                          }
                          className="w-4 h-4 text-[#2D5016] cursor-pointer"
                        />
                        <span className="ml-4 text-gray-700 flex-1">
                          {gift.name}
                        </span>
                      </label>
                    ))}
                  </div>
                )}

                <div className="mt-8 space-y-3">
                  <Button
                    onClick={handleConfirmRsvp}
                    disabled={confirmRsvpMutation.isPending}
                    className="w-full bg-[#2D5016] hover:bg-[#1F3810] text-white py-3 text-lg rounded-lg"
                  >
                    {confirmRsvpMutation.isPending
                      ? "Confirmando..."
                      : "Confirmar Presença"}
                  </Button>
                  <Button
                    onClick={() => setStep("search")}
                    variant="outline"
                    className="w-full border-gray-300 text-gray-700 hover:bg-gray-50 py-3 text-lg rounded-lg"
                  >
                    Voltar
                  </Button>
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3 mt-4">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <p className="text-red-800">{error}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Confirmation */}
          {step === "confirm" && (
            <div className="bg-green-50 border-2 border-green-200 rounded-lg p-8 text-center space-y-4">
              <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto" />
              <h2 className="text-3xl font-serif font-light text-green-900">
                Presença Confirmada!
              </h2>
              <p className="text-green-800 text-lg">{successMessage}</p>
              <p className="text-green-700">
                Um e-mail de confirmação foi enviado para você.
              </p>
              <div className="pt-4">
                <Button
                  onClick={() => navigate("/")}
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg"
                >
                  Voltar ao Início
                </Button>
              </div>
            </div>
          )}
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
