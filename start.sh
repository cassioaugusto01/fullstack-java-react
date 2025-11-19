#!/bin/bash

echo "🚀 Iniciando Fullstack Java + React..."
echo ""

# Verifica se Docker está rodando
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker não está rodando. Por favor, inicie o Docker primeiro."
    exit 1
fi

# Para containers existentes
echo "🧹 Limpando containers existentes..."
docker-compose -f docker-compose.dev.yml down

# Build e start
echo "🔨 Buildando e iniciando serviços..."
docker-compose -f docker-compose.dev.yml up --build

