"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesContractPrcgElmnt = void 0;
/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
const odata_v2_1 = require("@sap-cloud-sdk/odata-v2");
/**
 * This class represents the entity "A_SalesContractPrcgElmnt" of service "API_SALES_CONTRACT_SRV".
 */
class SalesContractPrcgElmnt extends odata_v2_1.Entity {
    constructor(_entityApi) {
        super(_entityApi);
    }
}
exports.SalesContractPrcgElmnt = SalesContractPrcgElmnt;
/**
 * Technical entity name for SalesContractPrcgElmnt.
 */
SalesContractPrcgElmnt._entityName = 'A_SalesContractPrcgElmnt';
/**
 * Default url path for the according service.
 */
SalesContractPrcgElmnt._defaultBasePath = '/sap/opu/odata/sap/API_SALES_CONTRACT_SRV';
/**
 * All key fields of the SalesContractPrcgElmnt entity.
 */
SalesContractPrcgElmnt._keys = [
    'SalesContract',
    'PricingProcedureStep',
    'PricingProcedureCounter'
];
//# sourceMappingURL=SalesContractPrcgElmnt.js.map