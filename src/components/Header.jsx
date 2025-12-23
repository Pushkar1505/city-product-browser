import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

const Header = ({ onRefresh }) => {
    const navigate = useNavigate();
    const { citiesVisited, productsVisited } = useAppContext();

    return (
        <AppBar position="static">
            <Toolbar sx={{ justifyContent: "space-between" }}>
                <Typography>
                    Cities Visited: {citiesVisited} | Products Visited: {productsVisited}
                </Typography>

                <Button
                    color="inherit"
                    onClick={() => {
                        onRefresh();
                        navigate("/");
                    }}
                >
                    Refresh
                </Button>
            </Toolbar>
        </AppBar>
    );
};

export default Header;
