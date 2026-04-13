
import type { CoinInterface } from '../interfaces/Coin'
import Coin from './Coin'

const CoinsTable = ({coins}: {coins: CoinInterface[]}) => {


  return (
    <table className="min-w-full table-auto w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Orden</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Nombre</th>
              <th className="px-4 py-3 text-right text-sm font-medium text-gray-600">Precio</th>
              <th className="px-4 py-3 text-right text-sm font-medium text-gray-600">Cambio 24h</th>
              <th className="px-4 py-3 text-center text-sm font-medium text-gray-600">Favoritos</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {coins.map((coin) => (
              <Coin
                key={coin.id}
                id={coin.id}
                name={coin.name}
                symbol={coin.symbol}
                current_price={coin.current_price}
                price_change_24h={coin.price_change_24h}
                image={coin.image}
              />
            ))}
          </tbody>
        </table>
  )
}

export default CoinsTable
