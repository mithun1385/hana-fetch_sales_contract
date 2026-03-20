"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesContractPrcgElmntRequestBuilder = void 0;
/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
const odata_v2_1 = require("@sap-cloud-sdk/odata-v2");
const SalesContractPrcgElmnt_1 = require("./SalesContractPrcgElmnt");
/**
 * Request builder class for operations supported on the {@link SalesContractPrcgElmnt} entity.
 */
class SalesContractPrcgElmntRequestBuilder extends odata_v2_1.RequestBuilder {
    /**
     * Returns a request builder for querying all `SalesContractPrcgElmnt` entities.
     * @returns A request builder for creating requests to retrieve all `SalesContractPrcgElmnt` entities.
     */
    getAll() {
        return new odata_v2_1.GetAllRequestBuilder(this.entityApi);
    }
    /**
     * Returns a request builder for retrieving one `SalesContractPrcgElmnt` entity based on its keys.
     * @param salesContract Key property. See {@link SalesContractPrcgElmnt.salesContract}.
     * @param pricingProcedureStep Key property. See {@link SalesContractPrcgElmnt.pricingProcedureStep}.
     * @param pricingProcedureCounter Key property. See {@link SalesContractPrcgElmnt.pricingProcedureCounter}.
     * @returns A request builder for creating requests to retrieve one `SalesContractPrcgElmnt` entity based on its keys.
     */
    getByKey(salesContract, pricingProcedureStep, pricingProcedureCounter) {
        return new odata_v2_1.GetByKeyRequestBuilder(this.entityApi, {
            SalesContract: salesContract,
            PricingProcedureStep: pricingProcedureStep,
            PricingProcedureCounter: pricingProcedureCounter
        });
    }
    /**
     * Returns a request builder for updating an entity of type `SalesContractPrcgElmnt`.
     * @param entity The entity to be updated
     * @returns A request builder for creating requests that update an entity of type `SalesContractPrcgElmnt`.
     */
    update(entity) {
        return new odata_v2_1.UpdateRequestBuilder(this.entityApi, entity);
    }
    delete(salesContractOrEntity, pricingProcedureStep, pricingProcedureCounter) {
        return new odata_v2_1.DeleteRequestBuilder(this.entityApi, salesContractOrEntity instanceof SalesContractPrcgElmnt_1.SalesContractPrcgElmnt
            ? salesContractOrEntity
            : {
                SalesContract: salesContractOrEntity,
                PricingProcedureStep: pricingProcedureStep,
                PricingProcedureCounter: pricingProcedureCounter
            });
    }
}
exports.SalesContractPrcgElmntRequestBuilder = SalesContractPrcgElmntRequestBuilder;
//# sourceMappingURL=SalesContractPrcgElmntRequestBuilder.js.map