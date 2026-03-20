"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesContractItemPartner = void 0;
/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
const odata_v2_1 = require("@sap-cloud-sdk/odata-v2");
/**
 * This class represents the entity "A_SalesContractItemPartner" of service "API_SALES_CONTRACT_SRV".
 */
class SalesContractItemPartner extends odata_v2_1.Entity {
    constructor(_entityApi) {
        super(_entityApi);
    }
}
exports.SalesContractItemPartner = SalesContractItemPartner;
/**
 * Technical entity name for SalesContractItemPartner.
 */
SalesContractItemPartner._entityName = 'A_SalesContractItemPartner';
/**
 * Default url path for the according service.
 */
SalesContractItemPartner._defaultBasePath = '/sap/opu/odata/sap/API_SALES_CONTRACT_SRV';
/**
 * All key fields of the SalesContractItemPartner entity.
 */
SalesContractItemPartner._keys = ['SalesContract', 'SalesContractItem', 'PartnerFunction'];
//# sourceMappingURL=SalesContractItemPartner.js.map