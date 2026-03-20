"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesContractItemPrcgElmnt = void 0;
/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
const odata_v2_1 = require("@sap-cloud-sdk/odata-v2");
/**
 * This class represents the entity "A_SalesContractItemPrcgElmnt" of service "API_SALES_CONTRACT_SRV".
 */
class SalesContractItemPrcgElmnt extends odata_v2_1.Entity {
    constructor(_entityApi) {
        super(_entityApi);
    }
}
exports.SalesContractItemPrcgElmnt = SalesContractItemPrcgElmnt;
/**
 * Technical entity name for SalesContractItemPrcgElmnt.
 */
SalesContractItemPrcgElmnt._entityName = 'A_SalesContractItemPrcgElmnt';
/**
 * Default url path for the according service.
 */
SalesContractItemPrcgElmnt._defaultBasePath = '/sap/opu/odata/sap/API_SALES_CONTRACT_SRV';
/**
 * All key fields of the SalesContractItemPrcgElmnt entity.
 */
SalesContractItemPrcgElmnt._keys = [
    'SalesContract',
    'SalesContractItem',
    'PricingProcedureStep',
    'PricingProcedureCounter'
];
//# sourceMappingURL=SalesContractItemPrcgElmnt.js.map