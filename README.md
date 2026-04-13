# Fixed Window Counter - Rate Limiter

A simple DDoS protection implementation using the **Fixed Window Counter** algorithm in Node.js + Express.

## How It Works

The Fixed Window Counter divides time into fixed windows (e.g., every 10 seconds). Each client (identified by IP) gets a request counter that resets at the start of each new window.

```
Window 1 (0s - 10s)     Window 2 (10s - 20s)
[req1][req2][req3] ✅    [req1][req2][req3] ✅
[req4] ❌ 429            [req4] ❌ 429
```

## Algorithm Logic

1. First request from an IP → create entry with `count=1` and `startTime=now`
2. Subsequent requests → check if current window has expired
   - **Expired** → reset counter and allow
   - **Not expired** → check if count exceeds limit
     - **Under limit** → increment count and allow
     - **Over limit** → reject with `429 Too Many Requests`

## Configuration

```js
const limiter = new Rate_Limiter(limit, windowMS);
```

| Parameter  | Description                        | Example |
|------------|------------------------------------|---------|
| `limit`    | Max requests allowed per window    | `3`     |
| `windowMS` | Window duration in milliseconds    | `10000` |

Current config: **3 requests per 10 seconds** per IP.

## Project Structure

```
├── server.js       # Express server + Rate_Limiter class
└── README.md
```

## Run

```bash
npm install express
node server.js
```

Server starts at `http://localhost:3000`

## Limitations of Fixed Window

- **Boundary burst problem** — a client can make `2x limit` requests by sending requests at the end of one window and the start of the next.
- For stricter control, consider **Sliding Window Log** or **Token Bucket** algorithms.
