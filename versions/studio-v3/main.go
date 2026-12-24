package main

import (
	"embed"
	"io/fs"
	"log"
	"net/http"
)

//go:embed public
var assets embed.FS

func main() {
	files, err := fs.Sub(assets, "public")
	if err != nil {
		log.Fatal(err)
	}
	log.Fatal(http.ListenAndServe("127.0.0.1:8789", http.FileServer(http.FS(files))))
}
