export const fetchToken = async () => {
  return new Promise((resolve) => setTimeout(() => resolve("fake-jwt-token-12345"), 300));
};

export const fetchData = async (token) => {
  if (!token) throw new Error("No token provided");
  return new Promise((resolve) =>
    setTimeout(() => {
      resolve([
        { id: 1, name: "The Matrix", year: "1999", watched: false, favorite: false },
        { id: 2, name: "Inception", year: "2010", watched: true, favorite: true },
      ]);
    }, 300)
  );
};
