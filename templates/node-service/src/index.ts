import http from "node:http"

const PORT = Number(process.env.PORT ?? 3000)

export const server = http.createServer((_req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" })
  res.end(JSON.stringify({ status: "ok" }))
})

if (process.argv[1]) {
  server.listen(PORT, () => {
    process.stdout.write(`Listening on http://localhost:${PORT}\n`)
  })
}
