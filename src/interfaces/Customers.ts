export default interface Customer {
    id?: string; /* id? = the id is not mandatory. we will not let to new user edit or enter it so the ? means it can be undefined */
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
}

/* creating interface - like builder of a customer object */