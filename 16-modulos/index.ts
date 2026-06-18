import { paginationPerPage, Customer} from './customer';

interface SpecialCustomer extends Customer {
    couponQuantity: number;
}

const specialCustomer: SpecialCustomer = {
    couponQuantity: 5,
    name: 'John Doe',
    age: 30
}
