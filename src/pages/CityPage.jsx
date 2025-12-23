import { Grid, Typography } from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import ListCard from "../components/ListCard";

const CityPage = () => {
    const { cityName } = useParams();
    const navigate = useNavigate();
    const { salesData, incrementCity } = useAppContext();

    useEffect(() => {
        if (cityName) {
            incrementCity();
        }
    }, [cityName]); 

    const products = salesData[cityName] || [];

    return (
        <>
            <Typography variant="h4" mb={3}>
                {cityName} - Products
            </Typography>

            <Grid container spacing={2}>
                {products.map(({ product, amount }) => (
                    <Grid item xs={12} sm={6} md={4} key={product}>
                        <ListCard
                            type="product"
                            label={product}
                            value={amount}
                            onClick={() => navigate(`/product/${product}`)}
                        />
                    </Grid>
                ))}
            </Grid>
        </>
    );
};

export default CityPage;
