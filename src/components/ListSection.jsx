import { Grid, Typography } from "@mui/material";

const ListSection = ({ title, children }) => {
    return (
        <>
            <Typography variant="h5" sx={{ mb: 2 }}>
                {title}
            </Typography>
            <Grid container spacing={2}>
                {children}
            </Grid>
        </>
    );
};

export default ListSection;
