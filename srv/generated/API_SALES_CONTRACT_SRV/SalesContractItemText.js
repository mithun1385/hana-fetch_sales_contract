"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesContractItemText = void 0;
/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
const odata_v2_1 = require("@sap-cloud-sdk/odata-v2");
/**
 * This class represents the entity "A_SalesContractItemText" of service "API_SALES_CONTRACT_SRV".
 */
class SalesContractItemText extends odata_v2_1.Entity {
    constructor(_entityApi) {
        super(_entityApi);
    }
}
exports.SalesContractItemText = SalesContractItemText;
/**
 * Technical entity name for SalesContractItemText.
 */
SalesContractItemText._entityName = 'A_SalesContractItemText';
/**
 * Default url path for the according service.
 */
SalesContractItemText._defaultBasePath = '/sap/opu/odata/sap/API_SALES_CONTRACT_SRV';
/**
 * All key fields of the SalesContractItemText entity.
 */
SalesContractItemText._keys = [
    'SalesContract',
    'SalesContractItem',
    'Language',
    'LongTextID'
];
//# sourceMappingURL=SalesContractItemText.js.map