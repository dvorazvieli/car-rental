# DriveNet – Car Rental (Angular + ASP.NET Web API)

A car rental web app: customers browse the fleet, sign in, pick dates and book a car; the price is calculated live, with a reduced daily rate for rentals of 3 days or more.

Final project of the Angular course, Software Engineering studies (2026). The interface is in Hebrew (RTL).

![Fleet](screenshots/cars.png)

## Client – Angular 21

- Standalone components: Home, Fleet (car list), Car details and booking, About, Login
- Routing with route parameters (`car-details/:id`)
- Services per domain (`auth`, `car`, `rent`) using `HttpClient` and RxJS
- Auth state kept in a `BehaviorSubject` and persisted in `localStorage`
- Booking form: date range, trip purpose, live calculation of days and total price
- Angular Material, SweetAlert2 dialogs, server-side rendering setup (Angular SSR)

| Home | Car details and booking |
|---|---|
| ![Home](screenshots/home.png) | ![Car details](screenshots/car-details.png) |

## Server – ASP.NET Web API (.NET Framework 4.7.2)

Three-layer architecture:

```
server/
  API/   Web API controllers: Car, Customer, Rent, City, Payment (attribute routing, CORS)
  BL/    business logic and DTOs
  DAL/   Entity Framework 6 data model (database first) over SQL Server LocalDB
```

Examples of endpoints: `GET api/car/getallcars`, `GET api/car/getcarsbyseats/{n}`, `POST api/customer/login`, `POST api/rent/addrent`, `GET api/rent/getrentthatavailablefromtoo/{start}/{end}`, `GET api/rent/getrentbycustomerid/{id}`.

The database (`server/API/App_Data/CarsDB.mdf`) contains demo data only: 9 cars, 5 cities, demo customers and rentals.

## Running locally

**Server**
1. Open `server/CarRental.sln` in Visual Studio 2019 or later (ASP.NET workload, includes SQL Server LocalDB and IIS Express).
2. Restore NuGet packages and run the `API` project. It listens on `http://localhost:53191`.

**Client**
```bash
cd client
npm install
npm start          # http://localhost:4200
```

Demo login: ID `1`, password `pass123`.

## Possible next steps

- "My rentals" page for the signed-in customer (the API endpoint `getrentbycustomerid` already exists)
- Hash passwords and stop storing card details in the database (use a payment provider)
- Show the signed-in user and a logout button in the navigation bar
- Move the API base URL to Angular environment files
