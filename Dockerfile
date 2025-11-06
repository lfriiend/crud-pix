# Usamos a imagem Node 20
FROM node:20-alpine

# Define o diretório de trabalho
WORKDIR /usr/src/app

# Copia os arquivos de dependência
COPY package.json yarn.lock ./

# Instala TODAS as dependências (incluindo devDependencies como o 'nest')
RUN yarn install --frozen-lockfile

# Copia o resto do código.
# O 'volumes' no docker-compose vai sobrescrever isso,
# mas é bom ter como base.
COPY . .

# Expõe a porta
EXPOSE 3000

# Comando padrão para rodar (que será sobrescrito
# pelo 'command' do docker-compose)
CMD ["yarn", "start:dev"]