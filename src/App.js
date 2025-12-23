import { Routes, Route, useNavigate } from "react-router-dom";
import { useEffect, useCallback, useRef } from "react";
import { fetchCities, fetchCitySales } from "./services/api";
import { useAppContext } from "./context/AppContext";

import Header from "./components/Header";
import Home from "./pages/Home";
import CityPage from "./pages/CityPage";
import ProductPage from "./pages/ProductPage";

function App() {
  const navigate = useNavigate();
  const isFirstLoad = useRef(true);
  const {
    setCities,
    setSalesData,
    setCitiesVisited,
    setProductsVisited,
  } = useAppContext();

  const loadData = useCallback(async () => {
    setCitiesVisited(0);
    setProductsVisited(0);

    const cityRes = await fetchCities();
    const citiesArray = cityRes.data.data;
    setCities(citiesArray);

    const allSales = {};

    await Promise.all(
      citiesArray.map(async (city) => {
        const res = await fetchCitySales(city);
        allSales[city] = Object.entries(res.data.data).map(
          ([product, amount]) => ({ product, amount })
        );
      })
    );

    setSalesData(allSales);
  }, []);

  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      navigate("/", { replace: true });
      loadData();
    }
  }, [loadData, navigate]);

  return (
    <>
      <Header onRefresh={loadData} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/city/:cityName" element={<CityPage />} />
        <Route path="/product/:productName" element={<ProductPage />} />
      </Routes>
    </>
  );
}

export default App;
