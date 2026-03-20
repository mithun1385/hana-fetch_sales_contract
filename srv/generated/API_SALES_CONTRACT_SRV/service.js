"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiSalesContractSrv = apiSalesContractSrv;
/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
const SalesContractApi_1 = require("./SalesContractApi");
const SalesContractItemApi_1 = require("./SalesContractItemApi");
const SalesContractItemPartnerApi_1 = require("./SalesContractItemPartnerApi");
const SalesContractItemPrcgElmntApi_1 = require("./SalesContractItemPrcgElmntApi");
const SalesContractItemTextApi_1 = require("./SalesContractItemTextApi");
const SalesContractPartnerApi_1 = require("./SalesContractPartnerApi");
const SalesContractPrcgElmntApi_1 = require("./SalesContractPrcgElmntApi");
const SalesContractTextApi_1 = require("./SalesContractTextApi");
const operations_1 = require("./operations");
const odata_v2_1 = require("@sap-cloud-sdk/odata-v2");
const BatchRequest_1 = require("./BatchRequest");
function apiSalesContractSrv(deSerializers = odata_v2_1.defaultDeSerializers) {
    return new ApiSalesContractSrv((0, odata_v2_1.mergeDefaultDeSerializersWith)(deSerializers));
}
class ApiSalesContractSrv {
    constructor(deSerializers) {
        this.apis = {};
        this.deSerializers = deSerializers;
    }
    initApi(key, entityApi) {
        if (!this.apis[key]) {
            this.apis[key] = entityApi._privateFactory(this.deSerializers);
        }
        return this.apis[key];
    }
    get salesContractApi() {
        const api = this.initApi('salesContractApi', SalesContractApi_1.SalesContractApi);
        const linkedApis = [
            this.initApi('salesContractItemApi', SalesContractItemApi_1.SalesContractItemApi),
            this.initApi('salesContractPartnerApi', SalesContractPartnerApi_1.SalesContractPartnerApi),
            this.initApi('salesContractPrcgElmntApi', SalesContractPrcgElmntApi_1.SalesContractPrcgElmntApi),
            this.initApi('salesContractTextApi', SalesContractTextApi_1.SalesContractTextApi)
        ];
        api._addNavigationProperties(linkedApis);
        return api;
    }
    get salesContractItemApi() {
        const api = this.initApi('salesContractItemApi', SalesContractItemApi_1.SalesContractItemApi);
        const linkedApis = [
            this.initApi('salesContractItemPartnerApi', SalesContractItemPartnerApi_1.SalesContractItemPartnerApi),
            this.initApi('salesContractItemPrcgElmntApi', SalesContractItemPrcgElmntApi_1.SalesContractItemPrcgElmntApi),
            this.initApi('salesContractApi', SalesContractApi_1.SalesContractApi),
            this.initApi('salesContractItemTextApi', SalesContractItemTextApi_1.SalesContractItemTextApi)
        ];
        api._addNavigationProperties(linkedApis);
        return api;
    }
    get salesContractItemPartnerApi() {
        const api = this.initApi('salesContractItemPartnerApi', SalesContractItemPartnerApi_1.SalesContractItemPartnerApi);
        const linkedApis = [
            this.initApi('salesContractApi', SalesContractApi_1.SalesContractApi),
            this.initApi('salesContractItemApi', SalesContractItemApi_1.SalesContractItemApi)
        ];
        api._addNavigationProperties(linkedApis);
        return api;
    }
    get salesContractItemPrcgElmntApi() {
        const api = this.initApi('salesContractItemPrcgElmntApi', SalesContractItemPrcgElmntApi_1.SalesContractItemPrcgElmntApi);
        const linkedApis = [
            this.initApi('salesContractApi', SalesContractApi_1.SalesContractApi),
            this.initApi('salesContractItemApi', SalesContractItemApi_1.SalesContractItemApi)
        ];
        api._addNavigationProperties(linkedApis);
        return api;
    }
    get salesContractItemTextApi() {
        const api = this.initApi('salesContractItemTextApi', SalesContractItemTextApi_1.SalesContractItemTextApi);
        const linkedApis = [
            this.initApi('salesContractApi', SalesContractApi_1.SalesContractApi),
            this.initApi('salesContractItemApi', SalesContractItemApi_1.SalesContractItemApi)
        ];
        api._addNavigationProperties(linkedApis);
        return api;
    }
    get salesContractPartnerApi() {
        const api = this.initApi('salesContractPartnerApi', SalesContractPartnerApi_1.SalesContractPartnerApi);
        const linkedApis = [this.initApi('salesContractApi', SalesContractApi_1.SalesContractApi)];
        api._addNavigationProperties(linkedApis);
        return api;
    }
    get salesContractPrcgElmntApi() {
        const api = this.initApi('salesContractPrcgElmntApi', SalesContractPrcgElmntApi_1.SalesContractPrcgElmntApi);
        const linkedApis = [this.initApi('salesContractApi', SalesContractApi_1.SalesContractApi)];
        api._addNavigationProperties(linkedApis);
        return api;
    }
    get salesContractTextApi() {
        const api = this.initApi('salesContractTextApi', SalesContractTextApi_1.SalesContractTextApi);
        const linkedApis = [this.initApi('salesContractApi', SalesContractApi_1.SalesContractApi)];
        api._addNavigationProperties(linkedApis);
        return api;
    }
    get operations() {
        return {
            releaseApprovalRequest: (parameter) => (0, operations_1.releaseApprovalRequest)(parameter, this.deSerializers),
            rejectApprovalRequest: (parameter) => (0, operations_1.rejectApprovalRequest)(parameter, this.deSerializers)
        };
    }
    get batch() {
        return BatchRequest_1.batch;
    }
    get changeset() {
        return BatchRequest_1.changeset;
    }
}
//# sourceMappingURL=service.js.map