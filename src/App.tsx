import { BrowserRouter, Route, Routes } from "react-router-dom"
import Layout from "./components/Layout"
import CoinsContainer from "./components/CoinsContainer"
import NotFound from "./components/NotFound"
import WatchList from "./components/WatchList"
import CoinContainer from "./components/CoinContainer"


const App = () => {

  return (
    <BrowserRouter>
      <Routes>
          <Route path="/" element={<Layout/>}>
            {/* Aquí van las rutas hijas */}
            <Route index element={<CoinsContainer />} />
            <Route path="watchList" element={<WatchList />} />
            <Route path="coins/:id" element={<CoinContainer />} />
            <Route path="*" element={<NotFound />} />
          </Route>
      </Routes>
    </BrowserRouter>

  )
}

export default App
