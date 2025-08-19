import axios from "axios"

const api_key = 'e901fe0a192196fa64c042cb40c48acb'  //my api key
// api_url = f'http://api.openweathermap.org/data/2.5/weather?q={city}&appid={api_key}'

const api=axios.create({
   baseURL: "https://api.openweathermap.org/data/2.5/weather",
})

export const weatherFun=(city)=>{
 return api.get("", {
    params: {
      q: city.trim(),
      appid: api_key,
      units: "metric",
    },
  });
}