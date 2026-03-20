"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesContractPartner = void 0;
/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
const odata_v2_1 = require("@sap-cloud-sdk/odata-v2");
/**
 * This class represents the entity "A_SalesContractPartner" of service "API_SALES_CONTRACT_SRV".
 */
class SalesContractPartner extends odata_v2_1.Entity {
    constructor(_entityApi) {
        super(_entityApi);
    }
}
exports.SalesContractPartner = SalesContractPartner;
/**
 * Technical entity name for SalesContractPartner.
 */
SalesContractPartner._entityName = 'A_SalesContractPartner';
/**
 * Default url path for the according service.
 */
SalesContractPartner._defaultBasePath = '/sap/opu/odata/sap/API_SALES_CONTRACT_SRV';
/**
 * All key fields of the SalesContractPartner entity.
 */
SalesContractPartner._keys = ['SalesContract', 'PartnerFunction'];
//# sourceMappingURL=SalesContractPartner.js.map