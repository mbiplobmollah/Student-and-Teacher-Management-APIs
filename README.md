# Student API Automation - Postman + Newman
## Project Overview
This project contains automated test cases for the Student Management APIs.

We have automated the complete CRUD flow:

- Create Student (POST)

- Get All Students (GET)

- Get Student by Registration ID (GET)

- Search Student by Name (GET with query param)

- Update Student (PUT)

- Delete Student (DELETE)

The collection is built using Postman test scripts and can be executed using Newman to generate HTML reports.

## Tools Used
- Postman
- Newman
- Node.js

## Project Structure
The collection includes:
1. Create Student (POST)
   - Validates Status Code
   - Validates Response structure
   - Stores created student data in collection variables
  
## How to run
- Clone the project
- give command ```npm i newman```
- Finally give command to execute ```node .\report.js```

- Documentation: [Postman documentation](https://documenter.getpostman.com/view/40687939/2sBXcLhJJi)
- Test Cases: [Test Cases]

## HTML Report Output:
<img width="786" height="808" alt="image" src="https://github.com/user-attachments/assets/0a72b51a-b7fc-43fc-95d7-9d2063e29ab8" />
