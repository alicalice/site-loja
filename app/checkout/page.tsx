'use client'

import { useState } from "react"
import { Frete } from "../../types/Frete"
import { useCart } from "@/Context/CartContext"
import { ResumoPedido } from "../components/ResumoPedido"

interface Endereco{
    cep: string
    rua:string
    bairro: string
    cidade: string
    estado: string
}

export default function Checkout() {
  const [endereco,setEndereco] = useState<Endereco>({
    cep:'',
    rua:'',
    bairro:'',
    cidade:'',
    estado:''
  });

  const [fretes,setFretes] = useState<Frete[]>([])
//usando useCart
  const {setFrete,frete:freteSelecionado}= useCart();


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

     calcularFrete(endereco.cep)

  }

  async function calcularFrete(cep: string) {
    const response = await fetch("/api/frete",{
      method:"POST",
      headers: {
        "Content-Type":"application/json"
      },
      body: JSON.stringify({cepDestino: cep})
    })

    const data = await response.json()

    setFretes(data)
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

      <div>

        

        <form className="container w-96 space-y-4 " onSubmit={(e)=>{
          e.preventDefault()
          console.log("submit disparou")
          buscarCep()
        }}>
          <h1 className="text-2xl font-semibold text-purple-300">Formulário</h1>

          <input
        className="input"
        placeholder="CEP"
        value={endereco.cep}
        onChange={(e)=> setEndereco({...endereco, cep: e.target.value})}
        /*onBlur={buscarCep}*/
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
        <button type="submit" className="button">Enviar</button>
        </form>
        
      </div>
      
      <div className="space-y-2">
        {fretes.map((frete)=>(
          <div key={frete.id} 
          className={`frete-option cursor-pointer border p-3 rounded 
          ${freteSelecionado?.id === frete.id ? 
          'selected':
          ''}`}
          onClick={()=>setFrete(frete)} //salvando no contexto
          >
            <p className="font-bold">{frete.nome}</p>
            <p>R${frete.preco.toFixed(2)}</p>
            <p>{frete.delivery_tempo}</p>
          </div>
        ))}
      </div>
      <div><ResumoPedido/></div>

    </main>

  );
}