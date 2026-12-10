# Atelier — Art Gallery Sales and Management System

## Demo credentials
- Username: `admin`
- Password: `admin123`

## Run locally

### 1. Java backend
The default profile uses an embedded H2 database with MySQL compatibility, so the project runs immediately for demonstration. Java 17 and Maven are required.

```powershell
$env:JAVA_HOME="C:\Program Files\Eclipse Adoptium\jdk-17.0.21.102-hotspot"
cd backend
& C:\Tools\apache-maven-3.9.9\bin\mvn.cmd spring-boot:run
```

Backend: http://localhost:8080

### 2. React frontend

```powershell
$node="C:\Tools\node\node-v22.12.0-win-x64"
$env:Path="$node;$env:Path"
npm install
npm run dev
```

Frontend: http://localhost:5173

## MySQL
Create the database using `database/art_gallery.sql`, then start the backend with:

```powershell
mvn spring-boot:run -Dspring-boot.run.profiles=mysql
```

Update `backend/src/main/resources/application-mysql.properties` with the local MySQL username and password. Replace the demo admin SQL placeholder with a BCrypt password hash in production.

## Main technical modules
- Java models demonstrate inheritance with `Artwork`, `Painting`, and `Sculpture`.
- `ArtworkDao` performs JDBC operations with `JdbcTemplate` and PreparedStatement-style parameter binding.
- `ArtworkBST` manually implements insert, delete, search, inorder, preorder, and postorder traversals.

## Marketplace features
- Visitors can filter and search the expanded 30-artwork collection.
- Artwork detail pages include complete artist information and purchase confirmation.
- Artists can register, log in, edit profiles, upload pending artworks, and manage their own collection.
- Administrators can approve or suspend artists and approve or reject uploaded artworks.
- Purchase requests are stored in `purchase_orders` and mark the artwork as sold.
