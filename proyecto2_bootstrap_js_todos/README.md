# Proyecto 2 — HTML + Bootstrap + JavaScript (TODOs API)

Consume TODOS los endpoints requeridos de la API de demo:
- Base: https://todoapitest.juansegaliz.com
- Swagger: https://todoapitest.juansegaliz.com/swagger/index.html

## Ejecutar sin Docker
Abre `index.html` o usa un servidor local:
```
python -m http.server 8080
# http://localhost:8080
```

## Docker (build + run)
```
docker compose -f docker-compose.build.yml up --build -d
# Abre http://localhost:8082
```

## Docker (solo run con imagen publicada)
```
export DOCKERHUB_USER=tuusuario
docker compose -f docker-compose.run.yml up -d
# Abre http://localhost:8082
```

## Notas
- `priority` se restringe a 1..3 desde el UI.
- Si en GET ves `0001-01-01` para fechas, es comportamiento de la API demo; en POST se ve fecha real.
