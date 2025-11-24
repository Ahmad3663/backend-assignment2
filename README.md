# COMP3123 Assignment 2 Backend (Node/Express/MongoDB)

## Run locally
1. Create `.env` based on `.env.example`
2. `npm install`
3. `npm start`

## API
- POST /api/v1/user/signup
- POST /api/v1/user/login

Protected (Bearer token):
- GET /api/v1/emp/employees
- GET /api/v1/emp/employees/:eid
- POST /api/v1/emp/employees
- PUT /api/v1/emp/employees/:eid
- DELETE /api/v1/emp/employees/:eid
- GET /api/v1/emp/employees/search?department=IT&position=Dev
- POST /api/v1/emp/employees/:eid/upload  (form-data key `photo`)
