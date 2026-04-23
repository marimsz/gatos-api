'use client'
import { useState } from "react";

export default function Home() {
  
  const [cat, setCat] = useState("")
  const [loading, setLoading] = useState(false)

  async function buscarGatos() {

    setLoading(true)

    const response = await fetch("https://api.thecatapi.com/v1/images/search")
    
    const data = await response.json()
    console.log(data)
    setCat(data[0].url)
    setLoading(false)
  }


  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
    <h1 className="text-3xl font-bold mb-6 text-cyan-900">Api Gatos</h1>
    <button onClick={buscarGatos} className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-800 transition" >
    {loading? "Carregando...": "Buscar Gato"}
    </button>
    <br />

   
    {cat && <img src={cat} width={300} className="mt-6 w-80 rounded-xl shandon-1g"/>}
    </main>
  );
}