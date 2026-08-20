import axios from "axios";
import { BASE_URL, KEY } from "../config";

export async function getWeather(city) {
  const response = await axios.get(BASE_URL, {
    params: {
      q: city,
      appid: KEY,
      units: "metric",
    },
  });

  return response.data;
}