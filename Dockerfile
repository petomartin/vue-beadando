# Teljes Node.js image
FROM node:20

# Munka könyvtár a konténerben
WORKDIR /app

# Függőségek telepítése
COPY package*.json ./
RUN npm install

# Projekt másolása a konténerbe
COPY . .

# Port megnyitása
EXPOSE 3000

# Fejlesztői módban futtatjuk a Vite szervert
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
