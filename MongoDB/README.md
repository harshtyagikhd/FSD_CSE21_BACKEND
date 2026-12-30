# MongoDB connection example

This example connects to the `fsd` database and verifies the connection with a
ping command.

Copy `.env.example` to `.env`, replace the placeholder values with your
MongoDB connection string, then install dependencies and run the example:

```powershell
Copy-Item .env.example .env
npm install
npm start
```

Keep `.env` private and never commit database credentials.
