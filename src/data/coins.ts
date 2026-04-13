import type { CoinInterface } from "../interfaces/Coin"
const coins: CoinInterface[] = [
    {
        order: 1,
        name: "Bitcoin",
        symbol: "BTC",
        price: 50000,
        priceChange: -5,
        code: "USD"
    },
    {
        order: 2,
        name: "Ethereum",
        symbol: "ETH",
        price: 4000,
        priceChange: 3,
        code: "USD"
    },
    {
        order: 3,
        name: "Litecoin",
        symbol: "LTC",
        price: 200,
        priceChange: 10,
        code: "USD"
    },
     {
        order: 4,
        name: "Bitcoin Cash",
        symbol: "BCH",
        price: 600,
        priceChange: 10,
        code: "USD"
    },
     {
        order: 5,
        name: "Cardano",
        symbol: "ADA",
        price: 2,
        priceChange: 5,
        code: "USD"
    },
     {
        order: 6,
        name: "Ripple",
        symbol: "XRP",
        price: 1,
        priceChange: 2,
        code: "USD"
    },
     {
        order: 7,
        name: "Polkadot",
        symbol: "DOT",
        price: 40,
        priceChange: 8,
        code: "USD"
    }





]

export default coins