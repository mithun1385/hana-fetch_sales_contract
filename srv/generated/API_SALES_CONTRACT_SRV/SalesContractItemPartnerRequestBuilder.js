"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesContractItemPartnerRequestBuilder = void 0;
/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
const odata_v2_1 = require("@sap-cloud-sdk/odata-v2");
const SalesContractItemPartner_1 = require("./SalesContractItemPartner");
/**
 * Request builder class for operations supported on the {@link SalesContractItemPartner} entity.
 */
class SalesContractItemPartnerRequestBuilder extends odata_v2_1.RequestBuilder {
    /**
     * Returns a request builder for querying all `SalesContractItemPartner` entities.
     * @returns A request builder for creating requests to retrieve all `SalesContractItemPartner` entities.
     */
    getAll() {
        return new odata_v2_1.GetAllRequestBuilder(this.entityApi);
    }
    /**
     * Returns a request builder for retrieving one `SalesContractItemPartner` entity based on its keys.
     * @param salesContract Key property. See {@link SalesContractItemPartner.salesContract}.
     * @param salesContractItem Key property. See {@link SalesContractItemPartner.salesContractItem}.
     * @param partnerFunction Key property. See {@link SalesContractItemPartner.partnerFunction}.
     * @returns A request builder for creating requests to retrieve one `SalesContractItemPartner` entity based on its keys.
     */
    getByKey(salesContract, salesContractItem, partnerFunction) {
        return new odata_v2_1.GetByKeyRequestBuilder(this.entityApi, {
            SalesContract: salesContract,
            SalesContractItem: salesContractItem,
            PartnerFunction: partnerFunction
        });
    }
    /**
     * Returns a request builder for updating an entity of type `SalesContractItemPartner`.
     * @param entity The entity to be updated
     * @returns A request builder for creating requests that update an entity of type `SalesContractItemPartner`.
     */
    update(entity) {
        return new odata_v2_1.UpdateRequestBuilder(this.entityApi, entity);
    }
    delete(salesContractOrEntity, salesContractItem, partnerFunction) {
        return new odata_v2_1.DeleteRequestBuilder(this.entityApi, salesContractOrEntity instanceof SalesContractItemPartner_1.SalesContractItemPartner
            ? salesContractOrEntity
            : {
                SalesContract: salesContractOrEntity,
                SalesContractItem: salesContractItem,
                PartnerFunction: partnerFunction
            });
    }
}
exports.SalesContractItemPartnerRequestBuilder = SalesContractItemPartnerRequestBuilder;
//# sourceMappingURL=SalesContractItemPartnerRequestBuilder.js.map