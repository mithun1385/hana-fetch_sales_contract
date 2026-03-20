"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesContractItemPrcgElmntRequestBuilder = void 0;
/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
const odata_v2_1 = require("@sap-cloud-sdk/odata-v2");
const SalesContractItemPrcgElmnt_1 = require("./SalesContractItemPrcgElmnt");
/**
 * Request builder class for operations supported on the {@link SalesContractItemPrcgElmnt} entity.
 */
class SalesContractItemPrcgElmntRequestBuilder extends odata_v2_1.RequestBuilder {
    /**
     * Returns a request builder for querying all `SalesContractItemPrcgElmnt` entities.
     * @returns A request builder for creating requests to retrieve all `SalesContractItemPrcgElmnt` entities.
     */
    getAll() {
        return new odata_v2_1.GetAllRequestBuilder(this.entityApi);
    }
    /**
     * Returns a request builder for retrieving one `SalesContractItemPrcgElmnt` entity based on its keys.
     * @param salesContract Key property. See {@link SalesContractItemPrcgElmnt.salesContract}.
     * @param salesContractItem Key property. See {@link SalesContractItemPrcgElmnt.salesContractItem}.
     * @param pricingProcedureStep Key property. See {@link SalesContractItemPrcgElmnt.pricingProcedureStep}.
     * @param pricingProcedureCounter Key property. See {@link SalesContractItemPrcgElmnt.pricingProcedureCounter}.
     * @returns A request builder for creating requests to retrieve one `SalesContractItemPrcgElmnt` entity based on its keys.
     */
    getByKey(salesContract, salesContractItem, pricingProcedureStep, pricingProcedureCounter) {
        return new odata_v2_1.GetByKeyRequestBuilder(this.entityApi, {
            SalesContract: salesContract,
            SalesContractItem: salesContractItem,
            PricingProcedureStep: pricingProcedureStep,
            PricingProcedureCounter: pricingProcedureCounter
        });
    }
    /**
     * Returns a request builder for updating an entity of type `SalesContractItemPrcgElmnt`.
     * @param entity The entity to be updated
     * @returns A request builder for creating requests that update an entity of type `SalesContractItemPrcgElmnt`.
     */
    update(entity) {
        return new odata_v2_1.UpdateRequestBuilder(this.entityApi, entity);
    }
    delete(salesContractOrEntity, salesContractItem, pricingProcedureStep, pricingProcedureCounter) {
        return new odata_v2_1.DeleteRequestBuilder(this.entityApi, salesContractOrEntity instanceof SalesContractItemPrcgElmnt_1.SalesContractItemPrcgElmnt
            ? salesContractOrEntity
            : {
                SalesContract: salesContractOrEntity,
                SalesContractItem: salesContractItem,
                PricingProcedureStep: pricingProcedureStep,
                PricingProcedureCounter: pricingProcedureCounter
            });
    }
}
exports.SalesContractItemPrcgElmntRequestBuilder = SalesContractItemPrcgElmntRequestBuilder;
//# sourceMappingURL=SalesContractItemPrcgElmntRequestBuilder.js.map