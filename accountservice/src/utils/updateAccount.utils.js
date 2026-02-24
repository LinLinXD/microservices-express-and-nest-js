
const availableAccountStatus = {
    new: ['active', 'blocked'],
    active: ['inactive', 'blocked'],
    inactive: ['active'],
    blocked: ['active'],
}

const availableAccountTypes = {
    root: ['sub'],
    sub: ['root'],
}

export {
    availableAccountStatus,
    availableAccountTypes
}