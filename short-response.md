# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will each be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content per question.

---

## Question 1:

Why is it unsafe to make requests to a third-party API (like Giphy) directly from frontend JavaScript code? What specific risk does this create, and how can a malicious user exploit it?

**Your answer here**:

- An API key embedded directly in frontend JavaScript can be accessible to clients when they open dev tools and view the page source. This means the key isn't a secret once clients can see it. A malicious user could extract the exposed key and exhaust the rate limit, running up costs or getting your key flagged/banned for abusive behavior, since the provider cannot distinguish their requests from your app's real ones.

---

## Question 2:

What is the proxy server strategy? How does it help avoid exposing API Keys in client-side code while still providing access to APIs that require keys?

**Your answer here**:

- The proxy server strategy is when a client sends a request to the server without any API key. The server will send a request to the API with the API key and sends the fetched data back to the client. The frontend still gets full access to the API's data, but the key itself never appears in any code or network traffic the client can inspect.

---

## Question 3:

What is an environment variable, and why do we store API keys in a .env file instead of directly in source code? What role does .gitignore play in this setup, and what could go wrong if the .env file were accidentally committed to GitHub?

**Your answer here**:

- An environment variable is a variable stored outside your source code, accessible in Node via `process.env`. We store the API key in a `.env` file because we want it to stay out of our codebase entirely and never be hardcoded into the files. `.gitignore` lists `.env` so it never commits, keeping it out of your GitHub history. If it were committed to GitHub, the key would become publicly visible in the repo's history, letting anyone use it.

---
