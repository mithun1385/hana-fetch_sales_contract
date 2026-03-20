"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesContractText = void 0;
/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
const odata_v2_1 = require("@sap-cloud-sdk/odata-v2");
/**
 * This class represents the entity "A_SalesContractText" of service "API_SALES_CONTRACT_SRV".
 */
class SalesContractText extends odata_v2_1.Entity {
    constructor(_entityApi) {
        super(_entityApi);
    }
}
exports.SalesContractText = SalesContractText;
/**
 * Technical entity name for SalesContractText.
 */
SalesContractText._entityName = 'A_SalesContractText';
/**
 * Default url path for the according service.
 */
SalesContractText._defaultBasePath = '/sap/opu/odata/sap/API_SALES_CONTRACT_SRV';
/**
 * All key fields of the SalesContractText entity.
 */
SalesContractText._keys = ['SalesContract', 'Language', 'LongTextID'];
//# sourceMappingURL=SalesContractText.js.map