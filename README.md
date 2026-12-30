# FSD Workshop-I Experiments (`25VA351`)

**ABES Engineering College, Ghaziabad**  
*Department of Electrical & Computer Engineering (ELCE)*  
*Session: 2026-27 | Semester: III (ODD Semester)*

## Student Details

| Field | Details |
| :--- | :--- |
| **Name** | Kunal Kumar |
| **Roll No.** | 2500320230043 |
| **Branch / Section** | B.Tech ELCE — Section A |
| **Course Name** | FSD Workshop-I |
| **Course Code** | 25VA351 |
| **Faculty Member** | Mr. Zishan |
| **Repository** | [FSD_SEM-3-ELCE-A-](https://github.com/kunalkumar10297-alt/FSD_SEM-3-ELCE-A-) |

---

## Index of Experiments

| Exp. No. | Experiment Title | Folder | CO | KL | Output Screenshot |
| :---: | :--- | :--- | :---: | :---: | :--- |
| 1 | Node.js Event-Driven Programming and Event Loop | [Experiment-01-Event-Loop](./Experiment-01-Event-Loop) | CO1 | K2 | [Experiment-01.png](./output/Experiment-01.png) |
| 2 | File Handling Using the Node.js `fs` Module | [Experiment-02-File-Handling](./Experiment-02-File-Handling) | CO2 | K3 | [Experiment-02.png](./output/Experiment-02.png) |
| 3 | Creating a Basic HTTP Server Using Node.js | [Experiment-03-HTTP-Server](./Experiment-03-HTTP-Server) | CO3 | K3 | [Experiment-03.png](./output/Experiment-03.png) |
| 4 | Building a Basic GraphQL API | [Experiment-04-GraphQL-API](./Experiment-04-GraphQL-API) | CO3 | K3 | [Experiment-04.png](./output/Experiment-04.png) |
| 5 | Implementing GET, POST, PUT and DELETE Routes in Node.js | [Experiment-05-CRUD-Routes](./Experiment-05-CRUD-Routes) | CO3 | K3 | [GET](./output/Experiment-05-GET.png) / [POST](./output/Experiment-05-POST.png) / [PUT](./output/Experiment-05-PUT.png) / [DELETE](./output/Experiment-05-DELETE.png) |
| 6 | Express Server Serving Separate HTML Pages | [Experiment-06-Express-HTML-Pages](./Experiment-06-Express-HTML-Pages) | CO3 | K3 | [Home](./output/Experiment-06-Home.png) / [About](./output/Experiment-06-About.png) / [Contact](./output/Experiment-06-Contact.png) / [404](./output/Experiment-06-404.png) |
| 7 | MongoDB Database and Collection Setup | [Experiment-07-MongoDB-Setup](./Experiment-07-MongoDB-Setup) | CO4 | K3 | [Experiment-07.png](./output/Experiment-07.png) |
| 8 | MongoDB CRUD Operations Using `mongosh` | [Experiment-08-Mongosh-CRUD](./Experiment-08-Mongosh-CRUD) | CO4 | K3 | [Experiment-08.png](./output/Experiment-08.png) |
| 9 | Developing a REST API Using Express and MongoDB | [Experiment-09-REST-API](./Experiment-09-REST-API) | CO5 | K6 | [Experiment-09.png](./output/Experiment-09.png) |
| 10 | Version Control and GitHub Submission | [Experiment-10-Git-GitHub](./Experiment-10-Git-GitHub) | CO5 | K6 | [Experiment-10.png](./output/Experiment-10.png) |
| 11 | Dockerizing a Node.js and MongoDB Application *(Value Added)* | [Experiment-11-Docker](./Experiment-11-Docker) | CO5 | K6 | [Experiment-11.png](./output/Experiment-11.png) |
| 12 | Student Management System Using MERN, Docker and Render *(Value Added)* | [Experiment-12-MERN-Student-System](./Experiment-12-MERN-Student-System) | CO5 | K6 | [Experiment-12.png](./output/Experiment-12.png) |

---

## Repository Structure

```text
FSD_SEM-3-ELCE-A-/
├── README.md
├── .gitignore
├── Experiment-01-Event-Loop/
├── Experiment-02-File-Handling/
├── Experiment-03-HTTP-Server/
├── Experiment-04-GraphQL-API/
├── Experiment-05-CRUD-Routes/
├── Experiment-06-Express-HTML-Pages/
├── Experiment-07-MongoDB-Setup/
├── Experiment-08-Mongosh-CRUD/
├── Experiment-09-REST-API/
├── Experiment-10-Git-GitHub/
├── Experiment-11-Docker/
├── Experiment-12-MERN-Student-System/
└── output/
    ├── Experiment-01.png
    ├── ...
    └── Experiment-12.png
```

## Tools & Technologies

- **Runtime:** Node.js LTS & npm
- **Backend:** Express.js, GraphQL (`express-graphql`), Mongoose
- **Database:** MongoDB & `mongosh`
- **Frontend:** React (Vite)
- **API Testing:** Postman / `curl` / `fetch`
- **Version Control:** Git & GitHub
- **Containerization & Deployment:** Docker & Render

## Notes on Security

- `node_modules/` and `.env` files are excluded via `.gitignore` and are never committed to GitHub.
- Experiments requiring environment variables provide `.env.example` templates containing variable names/placeholders only.
