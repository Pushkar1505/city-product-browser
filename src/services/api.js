import axios from "axios";

export const fetchCities = () =>
    axios.get("https://assessments.reliscore.com/api/cities/");

export const fetchCitySales = (city) =>
    axios.get(`https://assessments.reliscore.com/api/sales/${city}/`);
