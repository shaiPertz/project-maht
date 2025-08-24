import {Router} from "express"
import {getAllBooks,getBookById,createBook,deleteBook,updateBook} from "../controllers/bookController.js";
import {validateBody} from "../middleware/validateBody.js";
import createBookSchema from "../validation/book/createBookSchema.js";
import updateBookSchema from "../validation/book/updateBookSchema.js";

const bookRouter = Router()

bookRouter.get("/",getAllBooks);
bookRouter.get("/:googleId",getBookById);
bookRouter.post("/admin",validateBody(createBookSchema),createBook);
bookRouter.delete("/admin/:googleId",deleteBook);
bookRouter.patch("/admin/:googleId",validateBody(updateBookSchema),updateBook);

export default bookRouter;