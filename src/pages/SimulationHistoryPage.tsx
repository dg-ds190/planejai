import { useEffect,useState } from "react";
import { Trash2, ExternalLink, Currency, Goal } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  type SimulationRecord,
} from "../Data/simulation";
import { useSimulationStorage } from "../Hooks/useSimulationStorage";

export function SimulationHistoryPage() {
  const navigate = useNavigate();

  const {getAllFormData, deleteSimulation } = useSimulationStorage();

  const [simulations, setSimulations] = useState<SimulationRecord[]>([]);

  useEffect(() => {
    setSimulations(getAllFormData());
  }, []);

  const handleDelete = (id: string) => {
    deleteSimulation(id);
    setSimulations(getAllFormData());
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">
          Histórico de simulações
        </h1>

        <p className="mt-2 text-gray-500">
          Acompanhe o histórico de seus planos financeiros.
        </p>
      </header>

      <div className="space-y-4">
        {simulations.map((simulation) => (
          <div
            key={simulation.id}
            className="flex flex-col gap-5 rounded-2xl border bg-[var(--card)] p-5 shadow-sm md:flex-row md:items-center"
          >
            <div className="flex min-w-0 items-center gap-4 md:w-1/4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-purple-100">
                <Goal className="text-purple-600"size={24}/>
              </div>

              <div>
                <h2 className="font-semibold text-[var(--foreground)]">
                  {simulation.goalName}
                </h2>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {simulation.date}
                </p>
              </div>
            </div>

            <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <p className="text-xs font-medium uppercase text-gray-500 dark:test-gray-400">
                  Custo da meta
                </p>

                <p className="font-semibold text-[var(--foreground)]">
                  {simulation.goalAmount}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase text-gray-400">
                  Prazo
                </p>

                <p className="font-semibold text-[var(--foreground)]">
                  {simulation.goalDeadline} meses
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase text-gray-400">
                  Economia mensal
                </p>

                <p className="font-semibold text-[var(--foreground)]">
                 {(Number(
                    String(simulation.goalAmount)
                    .replace(/\./g,'')
                    .replace(',','.')
                 )/Number(simulation.goalDeadline)
                ).toLocaleString('pt-BR',
                    {
                        style: 'currency',
                        currency:'BRL',
                    }
                )}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-4">
              <button
                type="button"
                onClick={() => handleDelete(simulation.id)}
                className="text-red-500 transition hover:text-red-700"
                aria-label="Excluir simulação"
              >
                <Trash2 size={20} />
              </button>

              <button
                type="button"
                onClick={() => navigate(`/resultado/${simulation.id}`)}
                className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900"
              >
                <ExternalLink size={16} />
                Ver detalhes
              </button>
            </div>
          </div>
        ))}

        {simulations.length === 0 && (
          <div className="rounded-2xl border border-dashed p-10 text-center text-gray-500">
            Nenhuma simulação salva ainda.
          </div>
        )}
      </div>
    </main>
  );
}