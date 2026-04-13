import { Link } from "react-router-dom";
import type { CoinInterface } from "../interfaces/Coin";
import { useState, useEffect } from "react";

const Coin = ({
  id,
  name,
  symbol,
  current_price,
  image,
  price_change_24h,
}: CoinInterface) => {
  const [isFavorite, setIsFavorite] = useState<boolean>(false);

  useEffect(() => {
    try {
      const favorites: string[] = JSON.parse(localStorage.getItem("favorites") || "[]")
      setIsFavorite(Array.isArray(favorites) && favorites.includes(id))
    } catch (e) {
      setIsFavorite(false)
    }
  }, [id])

  const handleFavorites = () => {
    try {
      const raw = localStorage.getItem("favorites") || "[]"
      const favorites: string[] = JSON.parse(raw)
      let next: string[] = []

      if (Array.isArray(favorites) && favorites.includes(id)) {
        // remove from favorites
        next = favorites.filter(f => f !== id)
        setIsFavorite(false)
      } else {
        // add to favorites (avoid duplicates)
        next = Array.isArray(favorites) ? [...favorites.filter(Boolean), id] : [id]
        setIsFavorite(true)
      }

      localStorage.setItem("favorites", JSON.stringify(next))
      // dispatch an event so other components (like WatchList) can react without reload
      try { window.dispatchEvent(new CustomEvent('favorites-updated', { detail: { favorites: next } })) } catch { }
    } catch (e) {
      console.error('Error updating favorites', e)
    }
  };

  return (
    <tr className="hover:bg-gray-50">
      <td className="px-6 py-4 text-sm text-gray-600">{id}</td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <Link to={`/coins/${id}`} className="flex items-center gap-3">
            <div className="text-sm text-gray-500">
              <img src={image} alt={name} className="w-6 h-6" />
            </div>
            <div className="leading-tight">
              <div className="font-medium text-gray-800">{name}</div>
              <div className="text-sm text-gray-500">{symbol}</div>
            </div>
          </Link>
        </div>
      </td>

      {price_change_24h <= 0 ? (
        <td className="px-4 py-3 text-sm text-right text-red-500">
          ${current_price}
        </td>
      ) : (
        <td className="px-4 py-3 text-sm text-right text-green-500">
          ${current_price}
        </td>
      )}
      <td className="px-4 py-3 text-sm text-right text-gray-700">
        {price_change_24h?.toFixed(2)}%
      </td>

      <td className="px-4 py-3 text-center">
          {/* {isFavorite ? "Eliminar de favoritos" : "Agregar a favoritos"} */}
          <i className={`fa-solid fa-star ${isFavorite ? "text-yellow-500" : "text-gray-400"}`} onClick={handleFavorites}></i>
      </td>
    </tr>
  );
};

export default Coin;
