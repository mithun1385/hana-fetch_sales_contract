/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
import {
  Entity,
  DefaultDeSerializers,
  DeSerializers,
  DeserializedType
} from '@sap-cloud-sdk/odata-v2';
import type { SalesContractItemApi } from './SalesContractItemApi';
import {
  SalesContractItemPartner,
  SalesContractItemPartnerType
} from './SalesContractItemPartner';
import {
  SalesContractItemPrcgElmnt,
  SalesContractItemPrcgElmntType
} from './SalesContractItemPrcgElmnt';
import { SalesContract, SalesContractType } from './SalesContract';
import {
  SalesContractItemText,
  SalesContractItemTextType
} from './SalesContractItemText';

/**
 * This class represents the entity "A_SalesContractItem" of service "API_SALES_CONTRACT_SRV".
 */
export class SalesContractItem<T extends DeSerializers = DefaultDeSerializers>
  extends Entity
  implements SalesContractItemType<T>
{
  /**
   * Technical entity name for SalesContractItem.
   */
  static override _entityName = 'A_SalesContractItem';
  /**
   * Default url path for the according service.
   */
  static override _defaultBasePath =
    '/sap/opu/odata/sap/API_SALES_CONTRACT_SRV';
  /**
   * All key fields of the SalesContractItem entity.
   */
  static _keys = ['SalesContract', 'SalesContractItem'];
  /**
   * Sales Contract.
   * Maximum length: 10.
   */
  declare salesContract: DeserializedType<T, 'Edm.String'>;
  /**
   * Sales Contract Item.
   * Maximum length: 6.
   */
  declare salesContractItem: DeserializedType<T, 'Edm.String'>;
  /**
   * Higher-Level Item in Bill of Material Structures.
   * Maximum length: 6.
   * @nullable
   */
  declare higherLevelItem?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Sales Document Item Category.
   * Maximum length: 4.
   * @nullable
   */
  declare salesContractItemCategory?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Short Text for Sales Order Item.
   * Maximum length: 40.
   * @nullable
   */
  declare salesContractItemText?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Customer Reference.
   * Maximum length: 35.
   * @nullable
   */
  declare purchaseOrderByCustomer?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Material Number.
   * Maximum length: 40.
   * @nullable
   */
  declare material?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Material Number Used by Customer.
   * Maximum length: 35.
   * @nullable
   */
  declare materialByCustomer?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Date for Pricing and Exchange Rate.
   * @nullable
   */
  declare pricingDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  /**
   * Requested Quantity.
   * @nullable
   */
  declare requestedQuantity?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Unit of the Requested Quantity.
   * Maximum length: 3.
   * @nullable
   */
  declare requestedQuantityUnit?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * SAP Unit Code for Requested Quantity.
   * Maximum length: 3.
   * @nullable
   */
  declare requestedQuantitySapUnit?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * ISO Unit Code for Requested Quantity.
   * Maximum length: 3.
   * @nullable
   */
  declare requestedQuantityIsoUnit?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Gross Weight of the Item.
   * @nullable
   */
  declare itemGrossWeight?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Net Weight of the Item.
   * @nullable
   */
  declare itemNetWeight?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Unit of Weight.
   * Maximum length: 3.
   * @nullable
   */
  declare itemWeightUnit?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * SAP Unit Code for Item Weight.
   * Maximum length: 3.
   * @nullable
   */
  declare itemWeightSapUnit?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * ISO Unit Code for Item Weight.
   * Maximum length: 3.
   * @nullable
   */
  declare itemWeightIsoUnit?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Volume of the item.
   * @nullable
   */
  declare itemVolume?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Volume Unit.
   * Maximum length: 3.
   * @nullable
   */
  declare itemVolumeUnit?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * SAP Unit Code for Item Volume.
   * Maximum length: 3.
   * @nullable
   */
  declare itemVolumeSapUnit?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * ISO Unit Code for Item Volume.
   * Maximum length: 3.
   * @nullable
   */
  declare itemVolumeIsoUnit?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Target Value for Outline Agreement in Document Currency.
   * @nullable
   */
  declare outlineAgreementTargetAmount?: DeserializedType<
    T,
    'Edm.Decimal'
  > | null;
  /**
   * SD Document Currency.
   * Maximum length: 5.
   * @nullable
   */
  declare transactionCurrency?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Net Value of the Document Item in Document Currency.
   * @nullable
   */
  declare netAmount?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Material Group.
   * Maximum length: 9.
   * @nullable
   */
  declare materialGroup?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Product Price Group.
   * Maximum length: 2.
   * @nullable
   */
  declare materialPricingGroup?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Batch Number.
   * Maximum length: 10.
   * @nullable
   */
  declare batch?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Plant (Own or External).
   * Maximum length: 4.
   * @nullable
   */
  declare productionPlant?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Storage Location.
   * Maximum length: 4.
   * @nullable
   */
  declare storageLocation?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Shipping Point / Receiving Point.
   * Maximum length: 4.
   * @nullable
   */
  declare shippingPoint?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Incoterms (Part 1).
   * Maximum length: 3.
   * @nullable
   */
  declare incotermsClassification?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Incoterms (Part 2).
   * Maximum length: 28.
   * @nullable
   */
  declare incotermsTransferLocation?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Incoterms Location 1.
   * Maximum length: 70.
   * @nullable
   */
  declare incotermsLocation1?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Incoterms Location 2.
   * Maximum length: 70.
   * @nullable
   */
  declare incotermsLocation2?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Key for Terms of Payment.
   * Maximum length: 4.
   * @nullable
   */
  declare customerPaymentTerms?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Reason for Rejection of Sales Documents.
   * Maximum length: 2.
   * @nullable
   */
  declare salesDocumentRjcnReason?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Billing Block for Item.
   * Maximum length: 2.
   * @nullable
   */
  declare itemBillingBlockReason?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Work Breakdown Structure Element (WBS Element).
   * Maximum length: 24.
   * @nullable
   */
  declare wbsElement?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Profit Center.
   * Maximum length: 10.
   * @nullable
   */
  declare profitCenter?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Document Number of Reference Document.
   * Maximum length: 10.
   * @nullable
   */
  declare referenceSdDocument?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Item Number of the Reference Item.
   * Maximum length: 6.
   * @nullable
   */
  declare referenceSdDocumentItem?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Overall Processing Status (Item).
   * Maximum length: 1.
   * @nullable
   */
  declare sdProcessStatus?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Contract Start Date.
   * @nullable
   */
  declare salesContractValidityStartDate?: DeserializedType<
    T,
    'Edm.DateTime'
  > | null;
  /**
   * Contract End Date.
   * @nullable
   */
  declare salesContractValidityEndDate?: DeserializedType<
    T,
    'Edm.DateTime'
  > | null;
  /**
   * Validity Period of Contract.
   * Maximum length: 3.
   * @nullable
   */
  declare nmbrOfSalesContractValdtyPerd?: DeserializedType<
    T,
    'Edm.String'
  > | null;
  /**
   * Unit of Validity Period of Contract.
   * Maximum length: 1.
   * @nullable
   */
  declare salesContractValidityPerdUnit?: DeserializedType<
    T,
    'Edm.String'
  > | null;
  /**
   * Validity Period Category of Contract.
   * Maximum length: 2.
   * @nullable
   */
  declare salesContractValidityPerdCat?: DeserializedType<
    T,
    'Edm.String'
  > | null;
  /**
   * Date on Which Contract Is Signed.
   * @nullable
   */
  declare salesContractSignedDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  /**
   * Action at end of contract.
   * Maximum length: 4.
   * @nullable
   */
  declare salesContractFollowUpAction?: DeserializedType<
    T,
    'Edm.String'
  > | null;
  /**
   * Date for Action.
   * @nullable
   */
  declare slsContractFollowUpActionDate?: DeserializedType<
    T,
    'Edm.DateTime'
  > | null;
  /**
   * Subtotal 1 from Pricing Procedure for Price Element.
   * @nullable
   */
  declare subtotal1Amount?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Subtotal 2 from Pricing Procedure for Price Element.
   * @nullable
   */
  declare subtotal2Amount?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Subtotal 3 from Pricing Procedure for Price Element.
   * @nullable
   */
  declare subtotal3Amount?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Subtotal 4 from Pricing Procedure for Price Element.
   * @nullable
   */
  declare subtotal4Amount?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Subtotal 5 from Pricing Procedure for Price Element.
   * @nullable
   */
  declare subtotal5Amount?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Subtotal 6 from Pricing Procedure for Price Element.
   * @nullable
   */
  declare subtotal6Amount?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Released Quantity on Sales Contract Item.
   * @nullable
   */
  declare slsContrItemReleasedQuantity?: DeserializedType<
    T,
    'Edm.Decimal'
  > | null;
  /**
   * Released Quantity Unit on Sales Contract Item.
   * Maximum length: 3.
   * @nullable
   */
  declare slsContrItmReldQuantityUnit?: DeserializedType<
    T,
    'Edm.String'
  > | null;
  /**
   * One-to-many navigation property to the {@link SalesContractItemPartner} entity.
   */
  declare toPartner: SalesContractItemPartner<T>[];
  /**
   * One-to-many navigation property to the {@link SalesContractItemPrcgElmnt} entity.
   */
  declare toPricingElement: SalesContractItemPrcgElmnt<T>[];
  /**
   * One-to-one navigation property to the {@link SalesContract} entity.
   */
  declare toSalesContract?: SalesContract<T> | null;
  /**
   * One-to-many navigation property to the {@link SalesContractItemText} entity.
   */
  declare toText: SalesContractItemText<T>[];

  constructor(_entityApi: SalesContractItemApi<T>) {
    super(_entityApi);
  }
}

export interface SalesContractItemType<
  T extends DeSerializers = DefaultDeSerializers
> {
  salesContract: DeserializedType<T, 'Edm.String'>;
  salesContractItem: DeserializedType<T, 'Edm.String'>;
  higherLevelItem?: DeserializedType<T, 'Edm.String'> | null;
  salesContractItemCategory?: DeserializedType<T, 'Edm.String'> | null;
  salesContractItemText?: DeserializedType<T, 'Edm.String'> | null;
  purchaseOrderByCustomer?: DeserializedType<T, 'Edm.String'> | null;
  material?: DeserializedType<T, 'Edm.String'> | null;
  materialByCustomer?: DeserializedType<T, 'Edm.String'> | null;
  pricingDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  requestedQuantity?: DeserializedType<T, 'Edm.Decimal'> | null;
  requestedQuantityUnit?: DeserializedType<T, 'Edm.String'> | null;
  requestedQuantitySapUnit?: DeserializedType<T, 'Edm.String'> | null;
  requestedQuantityIsoUnit?: DeserializedType<T, 'Edm.String'> | null;
  itemGrossWeight?: DeserializedType<T, 'Edm.Decimal'> | null;
  itemNetWeight?: DeserializedType<T, 'Edm.Decimal'> | null;
  itemWeightUnit?: DeserializedType<T, 'Edm.String'> | null;
  itemWeightSapUnit?: DeserializedType<T, 'Edm.String'> | null;
  itemWeightIsoUnit?: DeserializedType<T, 'Edm.String'> | null;
  itemVolume?: DeserializedType<T, 'Edm.Decimal'> | null;
  itemVolumeUnit?: DeserializedType<T, 'Edm.String'> | null;
  itemVolumeSapUnit?: DeserializedType<T, 'Edm.String'> | null;
  itemVolumeIsoUnit?: DeserializedType<T, 'Edm.String'> | null;
  outlineAgreementTargetAmount?: DeserializedType<T, 'Edm.Decimal'> | null;
  transactionCurrency?: DeserializedType<T, 'Edm.String'> | null;
  netAmount?: DeserializedType<T, 'Edm.Decimal'> | null;
  materialGroup?: DeserializedType<T, 'Edm.String'> | null;
  materialPricingGroup?: DeserializedType<T, 'Edm.String'> | null;
  batch?: DeserializedType<T, 'Edm.String'> | null;
  productionPlant?: DeserializedType<T, 'Edm.String'> | null;
  storageLocation?: DeserializedType<T, 'Edm.String'> | null;
  shippingPoint?: DeserializedType<T, 'Edm.String'> | null;
  incotermsClassification?: DeserializedType<T, 'Edm.String'> | null;
  incotermsTransferLocation?: DeserializedType<T, 'Edm.String'> | null;
  incotermsLocation1?: DeserializedType<T, 'Edm.String'> | null;
  incotermsLocation2?: DeserializedType<T, 'Edm.String'> | null;
  customerPaymentTerms?: DeserializedType<T, 'Edm.String'> | null;
  salesDocumentRjcnReason?: DeserializedType<T, 'Edm.String'> | null;
  itemBillingBlockReason?: DeserializedType<T, 'Edm.String'> | null;
  wbsElement?: DeserializedType<T, 'Edm.String'> | null;
  profitCenter?: DeserializedType<T, 'Edm.String'> | null;
  referenceSdDocument?: DeserializedType<T, 'Edm.String'> | null;
  referenceSdDocumentItem?: DeserializedType<T, 'Edm.String'> | null;
  sdProcessStatus?: DeserializedType<T, 'Edm.String'> | null;
  salesContractValidityStartDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  salesContractValidityEndDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  nmbrOfSalesContractValdtyPerd?: DeserializedType<T, 'Edm.String'> | null;
  salesContractValidityPerdUnit?: DeserializedType<T, 'Edm.String'> | null;
  salesContractValidityPerdCat?: DeserializedType<T, 'Edm.String'> | null;
  salesContractSignedDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  salesContractFollowUpAction?: DeserializedType<T, 'Edm.String'> | null;
  slsContractFollowUpActionDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  subtotal1Amount?: DeserializedType<T, 'Edm.Decimal'> | null;
  subtotal2Amount?: DeserializedType<T, 'Edm.Decimal'> | null;
  subtotal3Amount?: DeserializedType<T, 'Edm.Decimal'> | null;
  subtotal4Amount?: DeserializedType<T, 'Edm.Decimal'> | null;
  subtotal5Amount?: DeserializedType<T, 'Edm.Decimal'> | null;
  subtotal6Amount?: DeserializedType<T, 'Edm.Decimal'> | null;
  slsContrItemReleasedQuantity?: DeserializedType<T, 'Edm.Decimal'> | null;
  slsContrItmReldQuantityUnit?: DeserializedType<T, 'Edm.String'> | null;
  toPartner: SalesContractItemPartnerType<T>[];
  toPricingElement: SalesContractItemPrcgElmntType<T>[];
  toSalesContract?: SalesContractType<T> | null;
  toText: SalesContractItemTextType<T>[];
}
