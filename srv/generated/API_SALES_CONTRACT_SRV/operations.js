"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.operations = void 0;
exports.releaseApprovalRequest = releaseApprovalRequest;
exports.rejectApprovalRequest = rejectApprovalRequest;
/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
const odata_v2_1 = require("@sap-cloud-sdk/odata-v2");
const FunctionResult_1 = require("./FunctionResult");
/**
 * Release Approval Request.
 * @param parameters - Object containing all parameters for the function.
 * @returns A request builder that allows to overwrite some of the values and execute the resulting request.
 */
function releaseApprovalRequest(parameters, deSerializers = odata_v2_1.defaultDeSerializers) {
    const params = {
        salesContract: new odata_v2_1.OperationParameter('SalesContract', 'Edm.String', parameters.salesContract)
    };
    return new odata_v2_1.OperationRequestBuilder('post', '/sap/opu/odata/sap/API_SALES_CONTRACT_SRV', 'releaseApprovalRequest', data => (0, odata_v2_1.transformReturnValueForComplexType)(data, data => (0, odata_v2_1.entityDeserializer)(deSerializers || odata_v2_1.defaultDeSerializers).deserializeComplexType(data, FunctionResult_1.FunctionResult)), params, deSerializers);
}
/**
 * Reject Approval Request.
 * @param parameters - Object containing all parameters for the function.
 * @returns A request builder that allows to overwrite some of the values and execute the resulting request.
 */
function rejectApprovalRequest(parameters, deSerializers = odata_v2_1.defaultDeSerializers) {
    const params = {
        salesContract: new odata_v2_1.OperationParameter('SalesContract', 'Edm.String', parameters.salesContract)
    };
    return new odata_v2_1.OperationRequestBuilder('post', '/sap/opu/odata/sap/API_SALES_CONTRACT_SRV', 'rejectApprovalRequest', data => (0, odata_v2_1.transformReturnValueForComplexType)(data, data => (0, odata_v2_1.entityDeserializer)(deSerializers || odata_v2_1.defaultDeSerializers).deserializeComplexType(data, FunctionResult_1.FunctionResult)), params, deSerializers);
}
exports.operations = {
    releaseApprovalRequest,
    rejectApprovalRequest
};
//# sourceMappingURL=operations.js.map