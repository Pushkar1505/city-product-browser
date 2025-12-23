import { Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import ListCard from "../components/ListCard";
import ListSection from "../components/ListSection";

const Home = () => {
    const { cities = [], allProducts = [] } = useAppContext();
    const navigate = useNavigate();

    return (
        <>
            <ListSection title="Cities">
                {cities.map((city) => (
                    <Grid item xs={12} sm={6} md={4} key={city}>
                        <ListCard
                            type="city"
                            label={city}
                            onClick={() => navigate(`/city/${city}`)}
                        />
                    </Grid>
                ))}
            </ListSection>

            <ListSection title="Products">
                {allProducts.map((product) => (
                    <Grid item xs={12} sm={6} md={4} key={product}>
                        <ListCard
                            type="product"
                            label={product}
                            onClick={() => navigate(`/product/${product}`)}
                        />
                    </Grid>
                ))}
            </ListSection>
        </>
    );
};

export default Home; 
