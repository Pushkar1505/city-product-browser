import { Grid, Typography } from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import ListCard from "../components/ListCard";

const ProductPage = () => {
    const { productName } = useParams();
    const navigate = useNavigate();
    const { salesData, incrementProduct } = useAppContext();

    useEffect(() => {
        if (productName) {
            incrementProduct();
        }
    }, [productName]);

    const cities = Object.entries(salesData)
        .map(([city, products]) => {
            const match = products.find((p) => p.product === productName);
            return match ? { city, amount: match.amount } : null;
        })
        .filter(Boolean);

    return (
        <>
            <Typography variant="h4" mb={3}>
                {productName} - Cities
            </Typography>

            <Grid container spacing={2}>
                {cities.map(({ city, amount }) => (
                    <Grid item xs={12} sm={6} md={4} key={city}>
                        <ListCard
                            type="city"
                            label={city}
                            value={amount}
                            onClick={() => navigate(`/city/${city}`)}
                        />
                    </Grid>
                ))}
            </Grid>
        </>
    );
};

export default ProductPage;
