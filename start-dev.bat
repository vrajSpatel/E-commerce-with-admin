@echo off
start "API" cmd /k "cd server && npm run dev"
start "Storefront" cmd /k "cd client && npm run dev"
start "Admin" cmd /k "cd admin && npm run dev"
