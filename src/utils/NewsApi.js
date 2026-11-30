class NewsApi {
  constructor({ baseUrl }) {
    this.baseUrl = baseUrl;
  }

  checkResponse(res) {
    if (res.ok) {
      return res.json();
    }
    return Promise.reject("Error del servidor: " + res.status);
  }

  getNews(keyword) {
    const finalUrl = `${this.baseUrl}/search-news?q=${keyword}`;

    return fetch(finalUrl)
      .then((res) => this.checkResponse(res))
      .then((data) => {
        return data;
      });
  }
}

const BASE_URL = import.meta.env.VITE_BASE_URL;

export const newsApi = new NewsApi({
  baseUrl: BASE_URL,
});
