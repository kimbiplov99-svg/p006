export const APIURL = "https://jsonplaceholder.typicode.com/users";

export function callApi(method, url, data, callback) {
  fetch(url, {
    method: method,
    headers: {
      "Content-Type": "application/json",
    },
    body: method === "GET" ? null : JSON.stringify(data),
  })
    .then((res) => res.json())
    .then((result) => callback(result))
    .catch((err) => console.error("API Error:", err));
}
