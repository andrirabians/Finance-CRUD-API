## Finance CRUD API
Finance List API is a simple backend application built with Express.js, TypeScript, Prisma ORM, and MySQL.
GIT
This project is used to manage finance records such as income and expenses. It provides basic CRUD features, including creating finance data, displaying all records, displaying detail data by ID, updating data, and deleting data.

## Tech Stack

- Node.js
- Express.js
- TypeScript
- Prisma ORM
- MySQL
- TSX

## Features

- Get all finance list data
- Create new finance data
- Get finance detail by ID
- Update finance data
- Delete finance data
- Use enum for moneyflow and currency
- Automatically generate createdAt and updatedAt using Prisma

## Prisma Model

```prisma
model FinanceList {
  id        Int       @id @default(autoincrement())
  title     String
  nominal   Decimal
  moneyflow Moneyflow
  date      DateTime
  currency  Currency
  createdAt DateTime  @default(now())
  updatedAt DateTime  @updatedAt
}

enum Moneyflow {
  income
  expense
}

enum Currency {
  IDR
  USD
}
```

## Installation

Install project dependencies:

```bash
npm install
```

## Generate Prisma Client

Run this command:

```bash
npx prisma generate
```

## Push Prisma Schema to Database

Run this command to create the database table based on your Prisma schema:

```bash
npx prisma db push
```

## Run the Server

```bash
npm run dev
```

## Folder Structure Example

```txt
src/
├── config/
│   └── database.ts
├── controllers/
│   └── FinanceListController.ts
│   └── HealthCheckController.ts
├── libs/
│   └── prisma.ts
├── routes/
│   └── financeRoute.ts
│   └── HealthCheckRoutes.ts
└── index.ts
```