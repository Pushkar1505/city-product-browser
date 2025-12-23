import { Card, CardContent, Typography, Box } from "@mui/material";
import LocationCityIcon from "@mui/icons-material/LocationCity";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

const ListCard = ({ label, value, type, onClick }) => {
    const isCity = type === "city";

    return (
        <Card
            onClick={onClick}
            sx={{
                cursor: "pointer",
                transition: "0.3s",
                "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: 6,
                },
                borderLeft: isCity ? "5px solid #1976d2" : "5px solid #2e7d32",
            }}
        >
            <CardContent>
                <Box display="flex" alignItems="center" gap={1}>
                    {isCity ? (
                        <LocationCityIcon color="primary" />
                    ) : (
                        <ShoppingCartIcon sx={{ color: "#2e7d32" }} />
                    )}

                    <Typography variant="h6">{label}</Typography>
                </Box>

                {value !== undefined && (
                    <Typography variant="body2" color="text.secondary">
                        Sales: {value}
                    </Typography>
                )}
            </CardContent>
        </Card>
    );
};

export default ListCard;
