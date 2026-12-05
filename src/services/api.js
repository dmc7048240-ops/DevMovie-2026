import axios from "axios";

const api = axios.create({
	baseURL: "https://api.themoviedb.org/3",
	params: {
		api_key: "c7e84a0b88f61c44ef767ac17f8f7a6d",
        language: "pt-BR",
        page: 1
	},
});

export default api;

//const url = 'https://api.themoviedb.org/3/movie/popular?language=en-US&page=1';