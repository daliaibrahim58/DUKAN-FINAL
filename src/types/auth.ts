

export interface IVendor {
    _id: string
    firstName: string
    lastName: string
    email: string
    password: string
    phone: string
    address: string
    shopName:string
    taxId: string
    ecomRecord: string
    bankName: string
    accountNumber: string
    createdAt: string
    updatedAt: string
    __v: number
}

export interface IUser {
        _id: string,
        email: string,
        firstName:string,
        lastName:string,
        isActive: true,
        createdAt: Date,
        updatedAt: Date,
        __v: number
}