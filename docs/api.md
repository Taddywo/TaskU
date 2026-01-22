Auth

POST /auth/register

POST /auth/login

Tasks

GET /tasks?from=&to= (do kalendarza)

POST /tasks

PATCH /tasks/:id

POST /tasks/:id/complete (albo patch status)

DELETE /tasks/:id

Pomodoro

POST /pomodoro/start (taskId opcjonalnie)

POST /pomodoro/stop

GET /pomodoro/stats?from=&to= (np. sesje dziennie)

Health

GET /health