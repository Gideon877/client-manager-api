# Contact & Client API (Backend)

A high-performance GraphQL API built with **NestJS**, **PostgreSQL**, and **TypeORM**. This server handles the business logic for managing clients, contacts, and their relational mapping.

🛠 Tech Stack
-------------

*   **Framework:** [NestJS](https://nestjs.com/)
    
*   **API:** [GraphQL](https://graphql.org/) (Code-first approach)
    
*   **Database:** [PostgreSQL](https://www.postgresql.org/)
    
*   **ORM:** [TypeORM](https://typeorm.io/)
    
*   **Package Manager:** Yarn
    

⚙️ Prerequisites
----------------

*   **Node.js** (v18+)
    
*   **PostgreSQL** instance running locally or via Docker.
    
*   **Yarn** installed (npm install --global yarn)
    

🚀 Getting Started
------------------

### 1\. Clone & Install

```bash
git clone https://github.com/Gideon877/contact-details  
cd contact-details/server # or your server directory  
yarn install   
```

### 2\. Environment Setup

Create a .env file in the root directory and add your database credentials:

```bash
DATABASE_HOST=localhost  
DATABASE_PORT=5432  
DATABASE_USER=postgres  
DATABASE_PASSWORD=your_password  
DATABASE_NAME=contact_manager   
```

### 3\. Run the Application

```bash
 # Development (watch mode)  
 yarn run start:dev  
 # Production mode  
 yarn run start:prod  
 ```

The server will be available at `http://localhost:4000/graphql`. You can open this URL in your browser to access the **Apollo Sandbox** and test your queries.

📂 Core Modules
---------------

*   **Clients Module:** Manages company/organization data.
    
*   **Contacts Module:** Manages individual personal data and linked emails.
    
*   **Common/Database:** Handles TypeORM configuration and PostgreSQL connection logic.
    

📜 Key GraphQL Queries
----------------------

Once the server is running, you can test the following:


```GraphQL
query GetStats {
    clients {  
        id      
        name      
        linkedContactsCount    
    }    

    contacts {      
        id      
        firstName      
        lastName    
    }  
}   
```

🧪 Testing
----------


```bash
# unit tests  
yarn run test  
# e2e tests  
yarn run test:e2e   
```