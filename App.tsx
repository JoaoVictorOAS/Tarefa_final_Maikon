
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  CarFront, 
  Calendar, 
  User, 
  ShieldCheck, 
  Layers, 
  Database, 
  Activity, 
  AlertCircle,
  CheckCircle2,
  Clock,
  ChevronRight,
  Info
} from 'lucide-react';
import { Container } from './infra/container/DiContainer';
import { ArchitectureLog, Car, Rental } from './types';
import { addHours, format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const App: React.FC = () => {
  const [logs, setLogs] = useState<ArchitectureLog[]>([]);
  const [availableCars, setAvailableCars] = useState<Car[]>([]);
  const [activeRentals, setActiveRentals] = useState<Rental[]>([]);
  const [selectedCarId, setSelectedCarId] = useState<string>('');
  const [userId, setUserId] = useState<string>('usuario-123');
  const [returnDate, setReturnDate] = useState<string>(
    format(addHours(new Date(), 25), "yyyy-MM-dd'T'HH:mm")
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const container = useMemo(() => Container.getInstance(), []);

  const refreshData = useCallback(async () => {
    const cars = await container.carRepo.listAvailable();
    setAvailableCars(cars);
    setActiveRentals([...container.rentalRepo.rentals]);
  }, [container]);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const addLog = useCallback((log: ArchitectureLog) => {
    setLogs(prev => [log, ...prev].slice(0, 50));
  }, []);

  const handleCreateRental = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsProcessing(true);

    try {
      const useCase = container.getCreateRentalUseCase(addLog);
      await useCase.execute({
        userId,
        carId: selectedCarId,
        expectedReturnDate: new Date(returnDate),
      });
      
      setSelectedCarId('');
      refreshData();
    } catch (err: any) {
      setErrorMessage(err.message);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex justify-center items-center w-full min-h-screen min-h-screen bg-slate-950 text-slate-200 p-4 md:p-8">

      <main className="flex justify-center items-center w-full min-h-screen">
        <div className="lg:col-span-7 space-y-6">
          <section className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
            <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between">
              <div className="flex items-center gap-2 font-semibold">
                <CarFront className="w-5 h-5 text-blue-500" />
                <h2>Criar Novo Aluguel</h2>
              </div>
              <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Camada de Aplicação</span>
            </div>
            <form onSubmit={handleCreateRental} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-tight">Selecionar Veículo</label>
                  <select 
                    required
                    value={selectedCarId}
                    onChange={(e) => setSelectedCarId(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  >
                    <option value="">Escolha um veículo...</option>
                    {availableCars.map(car => (
                      <option key={car.id} value={car.id}>
                        {car.name} ({car.licensePlate}) - R$ {car.dailyRate}/dia
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-tight">ID do Usuário</label>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                    <input 
                      type="text" 
                      value={userId}
                      onChange={(e) => setUserId(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      placeholder="Ex: usuario-123"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-tight">Data de Devolução Prevista</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                    <input 
                      type="datetime-local" 
                      required
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    />
                  </div>
                  <p className="text-[10px] text-slate-500 italic mt-1">Nota: A regra de negócio exige duração mínima de 24 horas.</p>
                </div>
              </div>

              {errorMessage && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-3 text-red-400 text-sm">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {errorMessage}
                </div>
              )}

              <button 
                disabled={isProcessing}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-bold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Confirmar Aluguel <ChevronRight className="w-4 h-4" /></>
                )}
              </button>
            </form>
          </section>

          <section className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between">
              <div className="flex items-center gap-2 font-semibold text-emerald-500">
                <Clock className="w-5 h-5" />
                <h2>Aluguéis Ativos</h2>
              </div>
              <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Estado de Persistência</span>
            </div>
            <div className="overflow-x-auto">
              {activeRentals.length === 0 ? (
                <div className="p-8 text-center text-slate-500 text-sm italic">
                  Nenhum aluguel em andamento.
                </div>
              ) : (
                <table className="w-full text-left text-sm">
                  <thead className="text-xs uppercase text-slate-500 font-bold bg-slate-950/50">
                    <tr>
                      <th className="px-4 py-3">Usuário</th>
                      <th className="px-4 py-3">ID Veículo</th>
                      <th className="px-4 py-3">Início</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {activeRentals.map(rental => (
                      <tr key={rental.id} className="hover:bg-slate-800/30 transition-colors">
                        <td className="px-4 py-3 font-medium">{rental.userId}</td>
                        <td className="px-4 py-3 text-slate-400 font-mono text-xs">{rental.carId}</td>
                        <td className="px-4 py-3 text-slate-400">{format(new Date(rental.startDate), 'dd/MM, HH:mm', { locale: ptBR })}</td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-[10px] font-bold uppercase">Aberto</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </section>
          <div className="lg:col-span-5 space-y-6">
          <section className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col h-[400px]">
            <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2 font-semibold text-amber-500">
                <Activity className="w-5 h-5" />
                <h2>Rastro em Tempo Real</h2>
              </div>
              <button 
                onClick={() => setLogs([])}
                className="text-[10px] text-slate-500 hover:text-slate-300 font-bold uppercase tracking-wider"
              >
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-2 font-mono text-[11px] space-y-1 bg-slate-950">
              {logs.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-700">
                  <Info className="w-8 h-8 mb-2 opacity-20" />
                  <p>Aguardando atividade do sistema...</p>
                </div>
              ) : (
                logs.map(log => (
                  <div key={log.id} className="flex gap-3 py-1 px-2 rounded hover:bg-white/5 transition-colors group">
                    <span className="text-slate-600 shrink-0">{format(log.timestamp, 'HH:mm:ss')}</span>
                    <span className={`shrink-0 font-bold uppercase w-20 ${
                      log.layer === 'Domínio' ? 'text-emerald-500' :
                      log.layer === 'Aplicação' ? 'text-blue-500' :
                      'text-slate-400'
                    }`}>
                      [{log.layer}]
                    </span>
                    <span className={`flex-1 ${
                      log.type === 'error' ? 'text-red-400' :
                      log.type === 'success' ? 'text-emerald-400' :
                      'text-slate-300'
                    }`}>
                      {log.message}
                    </span>
                    {log.type === 'success' && <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0 mt-0.5" />}
                    {log.type === 'error' && <AlertCircle className="w-3 h-3 text-red-500 shrink-0 mt-0.5" />}
                  </div>
                ))
              )}
            </div>
          </section>

        </div>
        </div>
      </main>
    </div>
  );
};

export default App;
