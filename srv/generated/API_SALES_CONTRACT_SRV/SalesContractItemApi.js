"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesContractItemApi = void 0;
/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
const SalesContractItem_1 = require("./SalesContractItem");
const SalesContractItemRequestBuilder_1 = require("./SalesContractItemRequestBuilder");
const odata_v2_1 = require("@sap-cloud-sdk/odata-v2");
class SalesContractItemApi {
    constructor(deSerializers = odata_v2_1.defaultDeSerializers) {
        this.entityConstructor = SalesContractItem_1.SalesContractItem;
        this.deSerializers = deSerializers;
    }
    /**
     * Do not use this method or the constructor directly.
     * Use the service function as described in the documentation to get an API instance.
     */
    static _privateFactory(deSerializers = odata_v2_1.defaultDeSerializers) {
        return new SalesContractItemApi(deSerializers);
    }
    _addNavigationProperties(linkedApis) {
        this.navigationPropertyFields = {
            TO_PARTNER: new odata_v2_1.Link('to_Partner', this, linkedApis[0]),
            TO_PRICING_ELEMENT: new odata_v2_1.Link('to_PricingElement', this, linkedApis[1]),
            TO_SALES_CONTRACT: new odata_v2_1.OneToOneLink('to_SalesContract', this, linkedApis[2]),
            TO_TEXT: new odata_v2_1.Link('to_Text', this, linkedApis[3])
        };
        return this;
    }
    requestBuilder() {
        return new SalesContractItemRequestBuilder_1.SalesContractItemRequestBuilder(this);
    }
    entityBuilder() {
        return (0, odata_v2_1.entityBuilder)(this);
    }
    customField(fieldName, isNullable = false) {
        return new odata_v2_1.CustomField(fieldName, this.entityConstructor, this.deSerializers, isNullable);
    }
    get fieldBuilder() {
        if (!this._fieldBuilder) {
            this._fieldBuilder = new odata_v2_1.FieldBuilder(SalesContractItem_1.SalesContractItem, this.deSerializers);
        }
        return this._fieldBuilder;
    }
    get schema() {
        if (!this._schema) {
            const fieldBuilder = this.fieldBuilder;
            this._schema = {
                /**
                 * Static representation of the {@link salesContract} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                SALES_CONTRACT: fieldBuilder.buildEdmTypeField('SalesContract', 'Edm.String', false),
                /**
                 * Static representation of the {@link salesContractItem} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                SALES_CONTRACT_ITEM: fieldBuilder.buildEdmTypeField('SalesContractItem', 'Edm.String', false),
                /**
                 * Static representation of the {@link higherLevelItem} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                HIGHER_LEVEL_ITEM: fieldBuilder.buildEdmTypeField('HigherLevelItem', 'Edm.String', true),
                /**
                 * Static representation of the {@link salesContractItemCategory} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                SALES_CONTRACT_ITEM_CATEGORY: fieldBuilder.buildEdmTypeField('SalesContractItemCategory', 'Edm.String', true),
                /**
                 * Static representation of the {@link salesContractItemText} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                SALES_CONTRACT_ITEM_TEXT: fieldBuilder.buildEdmTypeField('SalesContractItemText', 'Edm.String', true),
                /**
                 * Static representation of the {@link purchaseOrderByCustomer} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                PURCHASE_ORDER_BY_CUSTOMER: fieldBuilder.buildEdmTypeField('PurchaseOrderByCustomer', 'Edm.String', true),
                /**
                 * Static representation of the {@link material} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                MATERIAL: fieldBuilder.buildEdmTypeField('Material', 'Edm.String', true),
                /**
                 * Static representation of the {@link materialByCustomer} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                MATERIAL_BY_CUSTOMER: fieldBuilder.buildEdmTypeField('MaterialByCustomer', 'Edm.String', true),
                /**
                 * Static representation of the {@link pricingDate} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                PRICING_DATE: fieldBuilder.buildEdmTypeField('PricingDate', 'Edm.DateTime', true),
                /**
                 * Static representation of the {@link requestedQuantity} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                REQUESTED_QUANTITY: fieldBuilder.buildEdmTypeField('RequestedQuantity', 'Edm.Decimal', true),
                /**
                 * Static representation of the {@link requestedQuantityUnit} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                REQUESTED_QUANTITY_UNIT: fieldBuilder.buildEdmTypeField('RequestedQuantityUnit', 'Edm.String', true),
                /**
                 * Static representation of the {@link requestedQuantitySapUnit} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                REQUESTED_QUANTITY_SAP_UNIT: fieldBuilder.buildEdmTypeField('RequestedQuantitySAPUnit', 'Edm.String', true),
                /**
                 * Static representation of the {@link requestedQuantityIsoUnit} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                REQUESTED_QUANTITY_ISO_UNIT: fieldBuilder.buildEdmTypeField('RequestedQuantityISOUnit', 'Edm.String', true),
                /**
                 * Static representation of the {@link itemGrossWeight} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                ITEM_GROSS_WEIGHT: fieldBuilder.buildEdmTypeField('ItemGrossWeight', 'Edm.Decimal', true),
                /**
                 * Static representation of the {@link itemNetWeight} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                ITEM_NET_WEIGHT: fieldBuilder.buildEdmTypeField('ItemNetWeight', 'Edm.Decimal', true),
                /**
                 * Static representation of the {@link itemWeightUnit} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                ITEM_WEIGHT_UNIT: fieldBuilder.buildEdmTypeField('ItemWeightUnit', 'Edm.String', true),
                /**
                 * Static representation of the {@link itemWeightSapUnit} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                ITEM_WEIGHT_SAP_UNIT: fieldBuilder.buildEdmTypeField('ItemWeightSAPUnit', 'Edm.String', true),
                /**
                 * Static representation of the {@link itemWeightIsoUnit} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                ITEM_WEIGHT_ISO_UNIT: fieldBuilder.buildEdmTypeField('ItemWeightISOUnit', 'Edm.String', true),
                /**
                 * Static representation of the {@link itemVolume} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                ITEM_VOLUME: fieldBuilder.buildEdmTypeField('ItemVolume', 'Edm.Decimal', true),
                /**
                 * Static representation of the {@link itemVolumeUnit} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                ITEM_VOLUME_UNIT: fieldBuilder.buildEdmTypeField('ItemVolumeUnit', 'Edm.String', true),
                /**
                 * Static representation of the {@link itemVolumeSapUnit} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                ITEM_VOLUME_SAP_UNIT: fieldBuilder.buildEdmTypeField('ItemVolumeSAPUnit', 'Edm.String', true),
                /**
                 * Static representation of the {@link itemVolumeIsoUnit} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                ITEM_VOLUME_ISO_UNIT: fieldBuilder.buildEdmTypeField('ItemVolumeISOUnit', 'Edm.String', true),
                /**
                 * Static representation of the {@link outlineAgreementTargetAmount} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                OUTLINE_AGREEMENT_TARGET_AMOUNT: fieldBuilder.buildEdmTypeField('OutlineAgreementTargetAmount', 'Edm.Decimal', true),
                /**
                 * Static representation of the {@link transactionCurrency} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                TRANSACTION_CURRENCY: fieldBuilder.buildEdmTypeField('TransactionCurrency', 'Edm.String', true),
                /**
                 * Static representation of the {@link netAmount} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                NET_AMOUNT: fieldBuilder.buildEdmTypeField('NetAmount', 'Edm.Decimal', true),
                /**
                 * Static representation of the {@link materialGroup} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                MATERIAL_GROUP: fieldBuilder.buildEdmTypeField('MaterialGroup', 'Edm.String', true),
                /**
                 * Static representation of the {@link materialPricingGroup} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                MATERIAL_PRICING_GROUP: fieldBuilder.buildEdmTypeField('MaterialPricingGroup', 'Edm.String', true),
                /**
                 * Static representation of the {@link batch} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                BATCH: fieldBuilder.buildEdmTypeField('Batch', 'Edm.String', true),
                /**
                 * Static representation of the {@link productionPlant} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                PRODUCTION_PLANT: fieldBuilder.buildEdmTypeField('ProductionPlant', 'Edm.String', true),
                /**
                 * Static representation of the {@link storageLocation} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                STORAGE_LOCATION: fieldBuilder.buildEdmTypeField('StorageLocation', 'Edm.String', true),
                /**
                 * Static representation of the {@link shippingPoint} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                SHIPPING_POINT: fieldBuilder.buildEdmTypeField('ShippingPoint', 'Edm.String', true),
                /**
                 * Static representation of the {@link incotermsClassification} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                INCOTERMS_CLASSIFICATION: fieldBuilder.buildEdmTypeField('IncotermsClassification', 'Edm.String', true),
                /**
                 * Static representation of the {@link incotermsTransferLocation} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                INCOTERMS_TRANSFER_LOCATION: fieldBuilder.buildEdmTypeField('IncotermsTransferLocation', 'Edm.String', true),
                /**
                 * Static representation of the {@link incotermsLocation1} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                INCOTERMS_LOCATION_1: fieldBuilder.buildEdmTypeField('IncotermsLocation1', 'Edm.String', true),
                /**
                 * Static representation of the {@link incotermsLocation2} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                INCOTERMS_LOCATION_2: fieldBuilder.buildEdmTypeField('IncotermsLocation2', 'Edm.String', true),
                /**
                 * Static representation of the {@link customerPaymentTerms} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                CUSTOMER_PAYMENT_TERMS: fieldBuilder.buildEdmTypeField('CustomerPaymentTerms', 'Edm.String', true),
                /**
                 * Static representation of the {@link salesDocumentRjcnReason} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                SALES_DOCUMENT_RJCN_REASON: fieldBuilder.buildEdmTypeField('SalesDocumentRjcnReason', 'Edm.String', true),
                /**
                 * Static representation of the {@link itemBillingBlockReason} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                ITEM_BILLING_BLOCK_REASON: fieldBuilder.buildEdmTypeField('ItemBillingBlockReason', 'Edm.String', true),
                /**
                 * Static representation of the {@link wbsElement} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                WBS_ELEMENT: fieldBuilder.buildEdmTypeField('WBSElement', 'Edm.String', true),
                /**
                 * Static representation of the {@link profitCenter} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                PROFIT_CENTER: fieldBuilder.buildEdmTypeField('ProfitCenter', 'Edm.String', true),
                /**
                 * Static representation of the {@link referenceSdDocument} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                REFERENCE_SD_DOCUMENT: fieldBuilder.buildEdmTypeField('ReferenceSDDocument', 'Edm.String', true),
                /**
                 * Static representation of the {@link referenceSdDocumentItem} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                REFERENCE_SD_DOCUMENT_ITEM: fieldBuilder.buildEdmTypeField('ReferenceSDDocumentItem', 'Edm.String', true),
                /**
                 * Static representation of the {@link sdProcessStatus} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                SD_PROCESS_STATUS: fieldBuilder.buildEdmTypeField('SDProcessStatus', 'Edm.String', true),
                /**
                 * Static representation of the {@link salesContractValidityStartDate} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                SALES_CONTRACT_VALIDITY_START_DATE: fieldBuilder.buildEdmTypeField('SalesContractValidityStartDate', 'Edm.DateTime', true),
                /**
                 * Static representation of the {@link salesContractValidityEndDate} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                SALES_CONTRACT_VALIDITY_END_DATE: fieldBuilder.buildEdmTypeField('SalesContractValidityEndDate', 'Edm.DateTime', true),
                /**
                 * Static representation of the {@link nmbrOfSalesContractValdtyPerd} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                NMBR_OF_SALES_CONTRACT_VALDTY_PERD: fieldBuilder.buildEdmTypeField('NmbrOfSalesContractValdtyPerd', 'Edm.String', true),
                /**
                 * Static representation of the {@link salesContractValidityPerdUnit} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                SALES_CONTRACT_VALIDITY_PERD_UNIT: fieldBuilder.buildEdmTypeField('SalesContractValidityPerdUnit', 'Edm.String', true),
                /**
                 * Static representation of the {@link salesContractValidityPerdCat} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                SALES_CONTRACT_VALIDITY_PERD_CAT: fieldBuilder.buildEdmTypeField('SalesContractValidityPerdCat', 'Edm.String', true),
                /**
                 * Static representation of the {@link salesContractSignedDate} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                SALES_CONTRACT_SIGNED_DATE: fieldBuilder.buildEdmTypeField('SalesContractSignedDate', 'Edm.DateTime', true),
                /**
                 * Static representation of the {@link salesContractFollowUpAction} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                SALES_CONTRACT_FOLLOW_UP_ACTION: fieldBuilder.buildEdmTypeField('SalesContractFollowUpAction', 'Edm.String', true),
                /**
                 * Static representation of the {@link slsContractFollowUpActionDate} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                SLS_CONTRACT_FOLLOW_UP_ACTION_DATE: fieldBuilder.buildEdmTypeField('SlsContractFollowUpActionDate', 'Edm.DateTime', true),
                /**
                 * Static representation of the {@link subtotal1Amount} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                SUBTOTAL_1_AMOUNT: fieldBuilder.buildEdmTypeField('Subtotal1Amount', 'Edm.Decimal', true),
                /**
                 * Static representation of the {@link subtotal2Amount} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                SUBTOTAL_2_AMOUNT: fieldBuilder.buildEdmTypeField('Subtotal2Amount', 'Edm.Decimal', true),
                /**
                 * Static representation of the {@link subtotal3Amount} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                SUBTOTAL_3_AMOUNT: fieldBuilder.buildEdmTypeField('Subtotal3Amount', 'Edm.Decimal', true),
                /**
                 * Static representation of the {@link subtotal4Amount} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                SUBTOTAL_4_AMOUNT: fieldBuilder.buildEdmTypeField('Subtotal4Amount', 'Edm.Decimal', true),
                /**
                 * Static representation of the {@link subtotal5Amount} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                SUBTOTAL_5_AMOUNT: fieldBuilder.buildEdmTypeField('Subtotal5Amount', 'Edm.Decimal', true),
                /**
                 * Static representation of the {@link subtotal6Amount} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                SUBTOTAL_6_AMOUNT: fieldBuilder.buildEdmTypeField('Subtotal6Amount', 'Edm.Decimal', true),
                /**
                 * Static representation of the {@link slsContrItemReleasedQuantity} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                SLS_CONTR_ITEM_RELEASED_QUANTITY: fieldBuilder.buildEdmTypeField('SlsContrItemReleasedQuantity', 'Edm.Decimal', true),
                /**
                 * Static representation of the {@link slsContrItmReldQuantityUnit} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                SLS_CONTR_ITM_RELD_QUANTITY_UNIT: fieldBuilder.buildEdmTypeField('SlsContrItmReldQuantityUnit', 'Edm.String', true),
                ...this.navigationPropertyFields,
                /**
                 *
                 * All fields selector.
                 */
                ALL_FIELDS: new odata_v2_1.AllFields('*', SalesContractItem_1.SalesContractItem)
            };
        }
        return this._schema;
    }
}
exports.SalesContractItemApi = SalesContractItemApi;
//# sourceMappingURL=SalesContractItemApi.js.map