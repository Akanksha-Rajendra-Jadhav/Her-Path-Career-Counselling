# Her Path: Women's Career Counselling Platform

A full-stack career guidance app: take an interest assessment, get ranked career matches, and book one-to-one sessions with counsellors.

**Stack:** React 18 (Vite, React Router) · Java 17, Spring Boot 3, Spring Security (JWT), Spring Data JPA/Hibernate · H2 or MySQL

## Pages (made for women returning after marriage, career breaks or education gaps)
- **Home:** three starting paths (return to work, learn, start a business), myths vs facts, featured careers, stories, courses and gallery.
- **Career options:** 14 roles with filters (work from home, flexible, returnship, freelance, teaching) and "how to start" guidance.
- **Learn at Home:** self-learning skills for homemakers (embroidery and Aari work, tailoring, knitting and crochet, home décor and handmade crafts) with a 3-step start guide and places to learn. Edit `frontend/src/data/crafts.js`.
- **Courses:** filter by goal and cost. Includes NIOS, IGNOU, SWAYAM, NPTEL, Coursera, freeCodeCamp, Microsoft Learn and more.
- **Start a business:** 12 ideas filtered by budget and time, a 6-step roadmap, and funding (Mudra, Stand-Up India, Udyam, WEP, SHGs, FSSAI).
- **Success stories** (illustrative, clearly labelled), **Gallery** with lightbox, **About**, **Contact** with FAQ, **Events**.

### Customising the content
- Text and lists live in `frontend/src/data/` (`careerOptions.js`, `courses.js`, `business.js`, `stories.js`, `gallery.js`).
- Contact details: `frontend/src/config/site.js`.
- Gallery photos: put images in `frontend/public/gallery/` and set `src: '/gallery/photo.jpg'` on an item in `gallery.js`.
- Replace the illustrative stories with real ones only with each woman's written permission.
- Scheme limits and course details change. Re-check them on the official websites before publishing.

## Features
- **Authentication:** register and log in; passwords hashed with BCrypt; stateless **JWT** sessions.
- **Role-based access:** `USER` (seeker) and `COUNSELLOR`. Seekers take assessments and book; counsellors confirm or decline. Enforced on the server and by React route guards.
- **Career recommendation engine:** 12-question Holland (RIASEC) assessment, scored into six interest types, then 16 careers ranked by weighted match (best-fit type x3, second x2, third x1).
- **Session scheduling:** pick counsellor, day and time; taken slots are blocked and double-booking is rejected (HTTP 409). Statuses: Pending, Confirmed, Declined, Cancelled.
- **Events:** list workshops and register.
- **Contact form:** saved in the database (`POST /api/contact`).
- Responsive layout, keyboard and screen-reader friendly controls, dark-mode support.

## Run the frontend (no backend needed)
```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
```
With no `VITE_API_URL` set, the app runs in **demo mode**: a small in-browser API stores data in `localStorage`. Demo counsellor login: `meera@demo.herpath` / `demo1234`.

## Run with the Spring Boot backend
```bash
# terminal 1
cd backend
mvn spring-boot:run            # http://localhost:8080  (in-memory H2)
# MySQL instead:  DB_PASSWORD=... mvn spring-boot:run -Dspring-boot.run.profiles=mysql

# terminal 2
cd frontend
cp .env.example .env           # sets VITE_API_URL=http://localhost:8080
npm run dev
```
Set `JWT_SECRET` (32+ random characters) for anything beyond local use. Seeded demo counsellors use the password `demo1234`; remove `DataSeeder` before a real deployment.

## Where to see requests, messages and users (Admin page)
Log in with the admin account (demo: `admin@demo.herpath` / `demo1234`) and you land on **/admin**. It shows:
- **Session requests:** who booked, which counsellor, date, time, topic and status
- **Contact messages:** name, email and message (click the email to reply)
- **Registered users:** name, email, role and situation

Only the ADMIN role can open it. Change the demo password (or remove the seeded admin in `DataSeeder.java`) before any real deployment. The backend keeps its data in `backend/data/` (H2 file), so it survives restarts. Delete that folder to start fresh.

## API
| Method | Path | Access |
|---|---|---|
| POST | `/api/auth/register`, `/api/auth/login` | public |
| GET | `/api/me` | logged in |
| POST | `/api/assessments` | USER |
| GET | `/api/assessments/latest` | USER |
| GET | `/api/counsellors`, `/api/counsellors/{id}/busy?date=` | logged in |
| POST | `/api/sessions` | USER |
| GET | `/api/sessions` | logged in (own sessions) |
| PATCH | `/api/sessions/{id}` | USER may cancel; COUNSELLOR may confirm or decline |
| GET | `/api/admin/sessions`, `/api/admin/messages`, `/api/admin/users` | ADMIN |
| POST | `/api/contact` | public |
| GET | `/api/events` | public |
| POST | `/api/events/{id}/register` | logged in |

## Structure
```
frontend/src  api/ (mock + real)  pages/  components/  context/  data/  lib/recommend.js
backend/src/main/java/com/herpath  config/ (JWT, security, seeder)  model/  repo/  service/Recommender.java  web/ (controllers)
```

## Tests
`backend/src/test/.../RecommenderTest.java` checks scoring and ranking. The frontend demo flow (register, assessment, results, booking, confirmation, double-booking block, role guards) was verified in a browser.
