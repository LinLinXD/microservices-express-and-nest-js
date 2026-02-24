import { Router } from "express";
import { AccountController } from "../controllers/account.controller.js";
import { createAccount, deleteAccountById, getAccountById, updateAccountById } from "../schema/account-schema/account.schema.js";
import validate from "../middlewares/validate.js";

const accountRouter = Router();
const accountController = new AccountController();

accountRouter.post('/create', validate(createAccount), accountController.createAccount);
accountRouter.put('/update/:id', validate(updateAccountById), accountController.updateAccountById);
accountRouter.get('/getAccount/:id', validate(getAccountById), accountController.getAccountById);
accountRouter.get('/getAccounts', accountController.getAllAccounts);
accountRouter.delete('/delete/:id', validate(deleteAccountById), accountController.deleteAccountById);


export default accountRouter;