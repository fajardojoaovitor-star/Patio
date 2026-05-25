export default function PatioLogisticoApp() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-md">
        <div className="flex flex-col items-center mb-6">
          <div className="bg-green-600 text-white px-4 py-2 rounded-2xl text-xl font-bold shadow">
            PÁTIO LOGÍSTICO
          </div>
          <p className="text-gray-500 mt-3 text-center">
            Faça seu check-in ao chegar no pátio.
          </p>
        </div>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Nome do Motorista
            </label>
            <input
              type="text"
              placeholder="Digite seu nome"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Placa do Caminhão
            </label>
            <input
              type="text"
              placeholder="ABC1D23"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Transportadora
            </label>
            <input
              type="text"
              placeholder="Nome da transportadora"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 transition-all text-white font-bold py-3 rounded-2xl shadow-lg"
          >
            ENVIAR CHECK-IN
          </button>
        </form>

        <div className="mt-6 bg-gray-100 rounded-2xl p-4 text-sm text-gray-700">
          <p className="font-bold mb-2">📲 O que acontece depois?</p>
          <ul className="space-y-1">
            <li>✅ Horário registrado automaticamente</li>
            <li>✅ Você recebe aviso no celular</li>
            <li>✅ Histórico salvo no sistema</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 bg-white rounded-3xl shadow-xl p-6 w-full max-w-md">
        <h2 className="text-lg font-bold text-gray-800 mb-4">
          Exemplo de notificação
        </h2>

        <div className="bg-green-50 border border-green-200 rounded-2xl p-4">
          <p className="font-bold text-green-700 mb-2">
            🚛 NOVO CHECK-IN NO PÁTIO
          </p>

          <div className="space-y-1 text-gray-700">
            <p>⏰ Horário: 08:42</p>
            <p>👤 Motorista: João Silva</p>
            <p>🚚 Placa: ABC1D23</p>
            <p>🏢 Transportadora: TransBrasil</p>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-white rounded-3xl shadow-xl p-6 w-full max-w-2xl">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          COMO COLOCAR PARA FUNCIONAR
        </h2>

        <div className="space-y-4 text-gray-700">
          <div>
            <p className="font-bold">1. Criar Firebase</p>
            <p>
              Entre em https://console.firebase.google.com e crie um projeto.
            </p>
          </div>

          <div>
            <p className="font-bold">2. Ativar banco Firestore</p>
            <p>
              No Firebase clique em Firestore Database → Criar banco.
            </p>
          </div>

          <div>
            <p className="font-bold">3. Publicar o app</p>
            <p>
              Pode publicar gratuitamente usando Vercel ou Firebase Hosting.
            </p>
          </div>

          <div>
            <p className="font-bold">4. Criar QR Code</p>
            <p>
              Gere um QR Code apontando para o link do app e cole na entrada do pátio.
            </p>
          </div>

          <div>
            <p className="font-bold">5. Receber notificações</p>
            <p>
              Configure e-mail, WhatsApp ou Telegram para receber os check-ins.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
