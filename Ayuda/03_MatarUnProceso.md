Si queremos matar a 8081 le buscamos el PID:

Paso 1

netstat -ano | findstr :8081

Este devolvera algo como:
    TCP    0.0.0.0:8081           0.0.0.0:0              LISTENING       8104
    TCP    [::]:8081              [::]:0                 LISTENING       8104


paso 2: Esto mata el proceso
taskkill /PID 8104 /F
