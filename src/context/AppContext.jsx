import { createContext, useContext, useState, useMemo } from "react";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [cities, setCities] = useState([]);
    const [salesData, setSalesData] = useState({});
    const [citiesVisited, setCitiesVisited] = useState(0);
    const [productsVisited, setProductsVisited] = useState(0);

    const incrementCity = () =>
        setCitiesVisited((prev) => prev + 1);

    const incrementProduct = () =>
        setProductsVisited((prev) => prev + 1);

    const allProducts = useMemo(() => {
        const set = new Set();
        Object.values(salesData).forEach((products) =>
            products.forEach((p) => set.add(p.product))
        );
        return [...set];
    }, [salesData]);

    return (
        <AppContext.Provider
            value={{
                cities,
                setCities,
                salesData,
                setSalesData,
                allProducts,
                citiesVisited,
                productsVisited,
                setCitiesVisited,
                setProductsVisited,
                incrementCity,
                incrementProduct,
            }}
        >
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => useContext(AppContext);
