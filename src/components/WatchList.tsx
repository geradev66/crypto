import { useRef, useState, useEffect } from 'react'
import type { CoinInterface } from '../interfaces/Coin'
import CoinsTable from './CoinsTable'
import { URL_API } from '../constants/api'


const WatchList = () => {
const [coinsList, setCoinsList] = useState<CoinInterface[]>([])
const [coinsListOriginal, setCoinsListOriginal] = useState<CoinInterface[]>([])
const [loading, setLoading] = useState<boolean>(false)
const [error, setError] = useState<string | null>(null)
const searchInput = useRef<HTMLInputElement>(null)
const URL_COINS = "coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false"
  

  useEffect(() => {
    setLoading(true)
    const raw = localStorage.getItem("favorites") || "[]"
    let favorites: string[] = []
    try {
      favorites = JSON.parse(raw)
    } catch (e) {
      favorites = []
    }

    if (!Array.isArray(favorites) || favorites.length === 0) {
      setCoinsList([])
      setCoinsListOriginal([])
      setLoading(false)
      return
    }

    const base = URL_API || 'https://api.coingecko.com/api/v3'
    const url = `${base}/${URL_COINS}&ids=${encodeURIComponent(favorites.join(','))}`

    fetch(url)
      .then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return response.json()
      })
      .then(data => {
        setCoinsList(data)
        setCoinsListOriginal(data)
      })
      .catch(error => {
        console.error('Error fetching data:', error)
        setError('No se pudieron cargar las monedas. Por favor, intenta nuevamente más tarde.')
      })
      .finally(() => {
        setLoading(false)
      })

  }, [])

  const handleSearch = () => {
    const searchValue = searchInput.current?.value || ''
    const newCoinsList = coinsListOriginal.filter(coin => coin.name.toLowerCase().includes(searchValue.toLowerCase()))
    setCoinsList(newCoinsList)

  }

  const handleClearFavorites = () => {
    localStorage.removeItem("favorites")
    setCoinsList([])
    setCoinsListOriginal([])
  }

  if(loading){
    return (
      <div className={"mt-4 bg-white rounded-lg overflow-hidden"}>
        <div className="p-8 flex items-center justify-center">
          <div className="flex flex-col items-center">
            <div className="w-28 h-28 rounded-full p-1 bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-600 animate-spin">
              <div className="bg-white rounded-full w-full h-full flex items-center justify-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-200 via-blue-400 to-indigo-500 rounded-full animate-pulse"></div>
              </div>
            </div>
            <p className="mt-4 text-center text-gray-700 font-semibold">Cargando...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error){
    return (
      <div className={"mt-4 bg-white shadow-sm rounded-lg overflow-hidden"}>
        <p className="p-4 text-center text-gray-600 bg-red-200">Ocurrió un error: {error}</p>
      </div>
    )
  }

  return (
    <div>
      <button onClick ={handleClearFavorites} className="mb-4 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-700 transition-colors duration-300">Limpiar favoritos</button>
      <input
        type="text"
        placeholder="Buscar moneda"
        ref={searchInput}
        onChange={handleSearch}
        className="w-full  mt-10 px-3 py-2 border border-gray-200 rounded-md text-sm shadow-sm"
      />

      {coinsList.length > 0  ? (<CoinsTable coins={coinsList} />) : (<div className={"mt-4 bg-white shadow-sm rounded-lg overflow-hidden"}>
        <p className="p-4 text-center text-gray-600 bg-blue-200">No se encontraron resultados</p>
      </div>) }
      
  
    </div>
  )
}

export default WatchList
