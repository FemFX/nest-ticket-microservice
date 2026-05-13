#!/bin/bash
set -e

# Добавляем Go bin в PATH (для Linux/WSL/Windows Git Bash)
export PATH=$(go env GOPATH)/bin:$PATH

echo "Generating Go protobuf (media)..."

protoc -I ./proto \
    --go_out=./gen/go \
    --go-grpc_out=./gen/go \
    --go_opt=module=github.com/yrarami-teacinema/contracts \
    --go-grpc_opt=module=github.com/yrarami-teacinema/contracts \
    ./proto/media.proto

echo "Go generation completed."
