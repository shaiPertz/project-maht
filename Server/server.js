import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connect } from "./config/connectDB.js";
import bookRouter from "./routes/bookRouter.js";
import userRouter from "./routes/userRouter.js";

dotenv.config();
const app = express();



const ALLOWED_HOSTS = new Set([
    "localhost",
    "127.0.0.1",
    // "my-app.local",    // תוסיף מה שצריך
]);

const originDelegate = (origin, cb) => {
    if (!origin) return cb(null, true); // Postman/SSR
    try {
        const u = new URL(origin);
        const ok = /^https?$/.test(u.protocol) && ALLOWED_HOSTS.has(u.hostname);
        cb(null, ok);
    } catch (e) {
        cb(e, false);
    }
};

app.use(cors({
    origin: originDelegate,  // מאשר כל פורט לאותם hosts
    credentials: true,
    methods: ["GET","POST","PUT","PATCH","DELETE","OPTIONS"],
    allowedHeaders: ["Content-Type","Authorization"],
}));



app.use(express.json());

// לוג דיבוג
app.use((req, _res, next) => {
    console.log(`📅 ${new Date().toISOString()} - ${req.method} ${req.path}`);
    console.log('🔍 Origin:', req.get('Origin'));
    next();
});

connect();

app.use("/api/books", bookRouter);
app.use("/api/users", userRouter);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
