'use client'

import { useState } from "react"

interface Endereco{
    cep: string
    rua:string
    bairro: string
    cidade: string
    estado: string
}

export default function Home() {
  const [endereco,setEndereco] = useState<Endereco>({
    cep:'',
    rua:'',
    bairro:'',
    cidade:'',
    estado:''
  });

  async function buscarCep() {
    const response = await fetch(`https://viacep.com.br/ws/${endereco.cep}/json`);

    const data = await response.json()

    setEndereco({
      ...endereco,
      rua: data.logradouro,
      bairro: data.bairro,
      cidade: data.localidade,
      estado: data.uf
    })

  }

 


  return(

    <main className="
    min-h-screen
    flex
    flex-col
    items-center
    justify-center
    bg-[#0f0f1a]
    space-y-6
    ">

      <div className="text-center space-y-2">
        <h1 className="text-3xl font-semibold text-purple-300">
          Sistema para consulta de CEP
        </h1>
        <p className="text-gray-500 text-sm">
          Preencha o CEP para obter o endereço automaticamente.
        </p>
      </div>

      <div className="
      bg-[#1a1a2e]
        p-8 
        rounded-2xl
        shadow-lg
        w-96
        space-y-4
        border border-purple-800/30
      ">
        <h1 className="text-2xl font-semibold text-purple-300">Formulário</h1>
        <input
        className="input"
        placeholder="CEP"
        value={endereco.cep}
        onChange={(e)=> setEndereco({...endereco, cep: e.target.value})}
        onBlur={buscarCep}
        />
        <input
        className="input"
        placeholder="Rua"
        value={endereco.rua}
        onChange={(e)=>setEndereco({...endereco,rua: e.target.value})}
        />

        <input
        className="input"
        placeholder="Bairro"
        value={endereco.bairro}
        onChange={(e)=>setEndereco({...endereco,bairro: e.target.value})}
       
        />

        <input
        className="input"
        placeholder="Cidade"
        value={endereco.cidade}
        onChange={(e)=>setEndereco({...endereco,cidade: e.target.value})}
        />

        <input
        className="input"
        placeholder="Estado"
        value={endereco.estado}
        onChange={(e)=>setEndereco({...endereco,estado: e.target.value})}
        />
      </div>

    </main>

  );
}