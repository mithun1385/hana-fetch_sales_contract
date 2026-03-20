namespace Bookshop;
using { cuid } from '@sap/cds/common';

entity Books : cuid {
    
  name:String;
  cource:String;

}