export const fetchTextSummary = (
  textInput,
  setTextOutput,
  setError,
  setIsLoading,
  token,
  navigate
) => {
  setError("");
  setTextOutput("");
  setIsLoading(true);
  fetch("http://0.0.0.0:8000/summarize", {
    method: "POST",
    body: JSON.stringify({ input: textInput }),
    headers: {
      "Content-Type": "application/json",
      authorization: `${token}`,
    },
  })
    .then((res) => {
      if (res.status === 200) {
        return res.json().then((data) => {
          setTextOutput(data.summary);
          setError("");
          setIsLoading(false);
        });
      } else if (res.status === 401) {
        navigate("/login");
      } else if (res.status === 400) {
        return res.json().then((data) => {
          setError(data.detail);
          setIsLoading(false);
        });
      } else {
        throw new Error("An unknown error occurred");
      }
    })
    .catch((error) => {
      setError(error.message);
      setIsLoading(false);
    });
};
