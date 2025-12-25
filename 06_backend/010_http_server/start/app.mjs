import * as http from "http";

const server = http.createServer(function (req, res) {
  console.log("Request received:", req.method, req.url);
  if (req.url == "/hello") {
    res.end('<script>console.log("Hello, World!");</script>');
  } else if (req.url == "/bye") {
    res.end("Goodbye, !");
  }
});

server.listen(8080);
