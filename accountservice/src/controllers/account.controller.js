import { HttpError } from "../../error/http.error.js";
import { AccountService } from "../services/account.service.js";

export class AccountController {
    constructor() {
        this.accountService = new AccountService(); 
    }

    getAccountById = async (req, res) => {
        try{
            const id = req.params.id
            if(!id){
                return res.json({success: false, message: 'Undefined id', code: 400}).status(400)
            }
            const account = await this.accountService.getAccountById(id)

            return res.json({sucess: true, account: account}).status(500)
        } catch (err) {
            if( err instanceof HttpError) {
                return res.json(err.errorMessage).status(err.code);
            } 

            return res.json({success: false, message: err.message}).status(500)
        }
    }
    
    getAllAccounts = async (req, res) => {
        try{
            const accounts = await this.accountService.getAllAccounts()

            return res.json({sucess: true, accounts: accounts})
        } catch (err) {
            if( err instanceof HttpError) {
                return res.json(err.errorMessage).status(err.code);
            } 

            return res.json({success: false, message: err.message}).status(500)
        }
    }

    deleteAccountById = async (req, res) => {
        try{
            const id = req.params.id
            if(!id){
                return res.json({success: false, message: 'Undefined id', code: 400}).status(400)
            }
            const account = await this.accountService.deleteAccountById(id)

            return res.json({sucess: true, data: account})
        } catch (err) {
            if( err instanceof HttpError) {
                return res.json(err.errorMessage).status(err.code);
            } 

            return res.json({success: false, message: err.message}).status(500)
        }
    }

    createAccount = async (req, res) => {
        try{
            const accountInfo = req.body
            const account = await this.accountService.createAccount(accountInfo)

            return res.json({sucess: true, account: account})
        } catch (err) {
            if( err instanceof HttpError) {
                return res.json(err.errorMessage).status(err.code);
            } 

            return res.json({success: false, message: err.message}).status(500)
        }
    }

    updateAccountById = async (req, res) => {
        try{
            const id = req.params.id
            const updateInfo = req.body

            if(!id){
                return res.json({success: false, message: 'Undefined id', code: 400}).status(400)
            }
            const updatedAccount = await this.accountService.updateAccountById(id, updateInfo)

            return res.json({sucess: true, data: updatedAccount})
        } catch (err) {

        if(err instanceof HttpError) { // Usa instanceof, no typeof
            console.log(err);
            return res.status(err.code).json(err.errorMessage);
        }

            return res.json({success: false, message: err.message}).status(500)
        }
    }

}