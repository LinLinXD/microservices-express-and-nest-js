import { HttpError } from "../../error/http.error.js";
import accountModel from "../models/account.model.js";
import { availableAccountStatus, availableAccountTypes } from '../utils/updateAccount.utils.js'

export class AccountService {
    constructor() {
        this.accountModel = accountModel;
        this.availableAccountStatus = availableAccountStatus;
        this.availableAccountTypes = availableAccountTypes;

        this.getAccountById = this.getAccountById.bind(this);
        this.getAllAccounts = this.getAllAccounts.bind(this);
        this.deleteAccountById = this.deleteAccountById.bind(this);
        this.createAccount = this.createAccount.bind(this);
        this.updateAccountById = this.updateAccountById.bind(this);
    }

    getAccountById = async (id) => {
        const account = await this.accountModel.findById(id);

        if(!account){
            throw new HttpError(false, 'The account does not exist', 400) 
        }

        return account
    }

    async getAllAccounts() {
        return await this.accountModel.find({});
    }

    async createAccount({name, number, type, status}) {
        const newAccount = this.accountModel({
            name, 
            number, 
            type, 
            status
        })

        return await newAccount.save();
    }

    async deleteAccountById(id) {
        const account = await this.accountModel.findOneAndDelete(id);
        if(!account){
            throw new HttpError(false, 'The account does not exist', 400) 
        }

        return account
    }

    async updateAccountById(id, {name, number, type, status}) {
        if(name == null && number == null && type == null && status == null){
            throw new HttpError(false, 'Must provide at least one valid data to be updated', 400) 
        }

        const account = await this.accountModel.findById(id);

        if(!account){
            throw new HttpError(false, 'The account does not exist', 400) 
        }

        if(type){
            const availableTypes = this.availableAccountTypes[account.type]
            if (!availableTypes || !availableTypes.includes(type)) {
                throw new HttpError(false, 'The type given is not valid for update', 400) 
            }
        }

        if(status){
            const availableStatus = this.availableAccountStatus[account.status]
            if (!availableStatus || !availableStatus.includes(status)) {
                throw new HttpError(false, 'The type given is not valid for update', 400) 
            }
  
        }


        const updatedInfo = {
            name: name ?? account.name,
            number: number ?? account.number,
            type: type ?? account.type,
            status: status ?? account.status,
            updatedAt: Date.now()
        }

        return await this.accountModel.findByIdAndUpdate(id, updatedInfo, {new: true})

        
    }
}