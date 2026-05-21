import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3300/api",
  withCredentials: true,
});

// These will be injected from store after it initializes
let getToken = () => null;
let dispatchFn = () => {};

export const injectStore = (store) => {
  getToken = () => store.getState().auth.token;
  dispatchFn = store.dispatch.bind(store);
};

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status !== 401 || originalRequest?._retry) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      const { data } = await axios.post(
        "http://localhost:3300/api/refresh-token",
        {},
        { withCredentials: true }
      );

      dispatchFn(setAccessToken(data.accessToken));
      originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
      return api(originalRequest);
    } catch (refreshError) {
      dispatchFn(logout());
      return Promise.reject(refreshError);
    }
  }
);

export default api;