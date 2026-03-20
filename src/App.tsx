import { LayoutDashboard, Users, FilePlus2, Settings, Save } from "lucide-react"

function App() {
  return (
    <div className="min-h-screen flex bg-gray-100">
      <aside className="w-64 bg-white shadow-md p-6">
        <h2 className="text-2xl font-bold text-blue-600">CareAdmin</h2>

        <nav className="flex flex-col gap-4 text-gray-700 mt-4">
          <a href="#" className="flex items-center gap-2 hover:text-blue-600 transition">
            <LayoutDashboard size={18} className="text-gray-400 mr-2" />
            Dashboard
          </a>
          <a href="#" className="flex items-center gap-2 hover:text-blue-600 transition">
            <Users size={18} className="text-gray-400 mr-2" />
            Pacientes
          </a>
          <a href="#" className="flex items-center gap-2 hover:text-blue-600 transition">
            <FilePlus2 size={18} className="text-gray-400 mr-2" />
            Cadastro
          </a>
          <a href="#" className="flex items-center gap-2 hover:text-blue-600 transition">
            <Settings size={18} className="text-gray-400 mr-2" />
            Configurações
          </a>
        </nav>
      </aside>

      <main className="flex-1 p-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Painel Administrativo para Clínica Médica
          </h1>
          <p className="text-gray-500 mt-6">
            Gerencie pacientes e informações da clinica com praticidade.
          </p>
        </header>

        <section className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-2xl font-semibold text-blue-600 mb-6">
            Cadastro de Paciente
          </h2>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-gray-700">
                Nome completo
              </label>
              <input
                type="text"
                placeholder="Digite o nome do Paciente"
                className="border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-gray-700">
                CPF
              </label>
              <input
                type="text"
                placeholder="123.456.789-00"
                className="border border-gray-300 rounded-lg p-3 outiline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-gray-700">
                Data de Nascimento
              </label>
              <input
                type="date"
                placeholder="Data de Nascimento"
                className="border border-gray-300 rounded-lg p-3 outiline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-gray-700">
                Telefone
              </label>
              <input
                type="text"
                placeholder="(11) 91234-5678"
                className="border border-gray-300 rounded-lg p-3 outiline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-gray-700">
                Email
              </label>
              <input
                type="email"
                placeholder="paciente@email.com"
                className="border border-gray-300 rounded-lg p-3 outiline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-gray-700">
                Observações
              </label>
              <textarea
                placeholder="Observações"
                className="border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 md:col-span-2 min-h-[120px]"
              />
            </div>


            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-lg cursor-pointer font-semibold hover:bg-blue-700 transition md:col-span-2">
              <Save size={18} />
              Salvar Paciente
            </button>
          </form>


        </section>

        <section className="bg-white rounded-2xl shadow p-6 mt-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Pacientes cadastrados
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="p-3 text-sm font-semibold text-gray-700">Nome</th>
                  <th className="p-3 text-sm font-semibold text-gray-700">CPF</th>
                  <th className="p-3 text-sm font-semibold text-gray-700">Nascimento</th>
                  <th className="p-3 text-sm font-semibold text-gray-700">Telefone</th>
                  <th className="p-3 text-sm font-semibold text-gray-700">Email</th>
                  <th className="p-3 text-sm font-semibold text-gray-700">Observações</th>
                </tr>
              </thead>

              <tbody>
                <tr className="border-t border-gray-200 hover:bg-gray-50">
                  <td className="p-3 text-sm text-gray-700">Maria Silva</td>
                  <td className="p-3 text-sm text-gray-700">123.456.789-00</td>
                  <td className="p-3 text-sm text-gray-700">10/05/1990</td>
                  <td className="p-3 text-sm text-gray-700">(11) 98765-4321</td>
                  <td className="p-3 text-sm text-gray-700">maria@email.com</td>
                  <td className="p-3 text-sm text-gray-700">Paciente alérgica a dipirona</td>
                </tr>

                <tr className="border-t border-gray-200 hover:bg-gray-50">
                  <td className="p-3 text-sm text-gray-700">João Pereira</td>
                  <td className="p-3 text-sm text-gray-700">987.654.321-00</td>
                  <td className="p-3 text-sm text-gray-700">22/08/1985</td>
                  <td className="p-3 text-sm text-gray-700">(11) 97654-3210</td>
                  <td className="p-3 text-sm text-gray-700">joao@email.com</td>
                  <td className="p-3 text-sm text-gray-700">Retorno em 30 dias</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

      </main>

    </div>


  )
}

export default App