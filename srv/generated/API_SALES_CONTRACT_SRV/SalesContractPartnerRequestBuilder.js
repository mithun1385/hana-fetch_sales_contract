"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesContractPartnerRequestBuilder = void 0;
/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
const odata_v2_1 = require("@sap-cloud-sdk/odata-v2");
const SalesContractPartner_1 = require("./SalesContractPartner");
/**
 * Request builder class for operations supported on the {@link SalesContractPartner} entity.
 */
class SalesContractPartnerRequestBuilder extends odata_v2_1.RequestBuilder {
    /**
     * Returns a request builder for querying all `SalesContractPartner` entities.
     * @returns A request builder for creating requests to retrieve all `SalesContractPartner` entities.
     */
    getAll() {
        return new odata_v2_1.GetAllRequestBuilder(this.entityApi);
    }
    /**
     * Returns a request builder for retrieving one `SalesContractPartner` entity based on its keys.
     * @param salesContract Key property. See {@link SalesContractPartner.salesContract}.
     * @param partnerFunction Key property. See {@link SalesContractPartner.partnerFunction}.
     * @returns A request builder for creating requests to retrieve one `SalesContractPartner` entity based on its keys.
     */
    getByKey(salesContract, partnerFunction) {
        return new odata_v2_1.GetByKeyRequestBuilder(this.entityApi, {
            SalesContract: salesContract,
            PartnerFunction: partnerFunction
        });
    }
    /**
     * Returns a request builder for updating an entity of type `SalesContractPartner`.
     * @param entity The entity to be updated
     * @returns A request builder for creating requests that update an entity of type `SalesContractPartner`.
     */
    update(entity) {
        return new odata_v2_1.UpdateRequestBuilder(this.entityApi, entity);
    }
    delete(salesContractOrEntity, partnerFunction) {
        return new odata_v2_1.DeleteRequestBuilder(this.entityApi, salesContractOrEntity instanceof SalesContractPartner_1.SalesContractPartner
            ? salesContractOrEntity
            : {
                SalesContract: salesContractOrEntity,
                PartnerFunction: partnerFunction
            });
    }
}
exports.SalesContractPartnerRequestBuilder = SalesContractPartnerRequestBuilder;
//# sourceMappingURL=SalesContractPartnerRequestBuilder.js.map