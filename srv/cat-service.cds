using {Bookshop as db} from '../db/schema';
using { sap.common } from '@sap/cds/common';


service BookService {

    entity Books as projection on db.Books;

    function readInvoiceNumber(salesOrderID: String)
        returns array of {
            SalesContract: String;
            SalesContractItem: String;
            ValidTo: Date;
        };

}