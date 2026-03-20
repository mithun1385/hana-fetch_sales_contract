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
export declare class SalesContractItem<
  T extends DeSerializers = DefaultDeSerializers
>
  extends Entity
  implements SalesContractItemType<T>
{
  /**
   * Technical entity name for SalesContractItem.
   */
  static _entityName: string;
  /**
   * Default url path for the according service.
   */
  static _defaultBasePath: string;
  /**
   * All key fields of the SalesContractItem entity.
   */
  static _keys: string[];
  /**
   * Sales Contract.
   * Maximum length: 10.
   */
  salesContract: DeserializedType<T, 'Edm.String'>;
  /**
   * Sales Contract Item.
   * Maximum length: 6.
   */
  salesContractItem: DeserializedType<T, 'Edm.String'>;
  /**
   * Higher-Level Item in Bill of Material Structures.
   * Maximum length: 6.
   * @nullable
   */
  higherLevelItem?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Sales Document Item Category.
   * Maximum length: 4.
   * @nullable
   */
  salesContractItemCategory?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Short Text for Sales Order Item.
   * Maximum length: 40.
   * @nullable
   */
  salesContractItemText?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Customer Reference.
   * Maximum length: 35.
   * @nullable
   */
  purchaseOrderByCustomer?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Material Number.
   * Maximum length: 40.
   * @nullable
   */
  material?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Material Number Used by Customer.
   * Maximum length: 35.
   * @nullable
   */
  materialByCustomer?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Date for Pricing and Exchange Rate.
   * @nullable
   */
  pricingDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  /**
   * Requested Quantity.
   * @nullable
   */
  requestedQuantity?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Unit of the Requested Quantity.
   * Maximum length: 3.
   * @nullable
   */
  requestedQuantityUnit?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * SAP Unit Code for Requested Quantity.
   * Maximum length: 3.
   * @nullable
   */
  requestedQuantitySapUnit?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * ISO Unit Code for Requested Quantity.
   * Maximum length: 3.
   * @nullable
   */
  requestedQuantityIsoUnit?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Gross Weight of the Item.
   * @nullable
   */
  itemGrossWeight?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Net Weight of the Item.
   * @nullable
   */
  itemNetWeight?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Unit of Weight.
   * Maximum length: 3.
   * @nullable
   */
  itemWeightUnit?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * SAP Unit Code for Item Weight.
   * Maximum length: 3.
   * @nullable
   */
  itemWeightSapUnit?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * ISO Unit Code for Item Weight.
   * Maximum length: 3.
   * @nullable
   */
  itemWeightIsoUnit?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Volume of the item.
   * @nullable
   */
  itemVolume?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Volume Unit.
   * Maximum length: 3.
   * @nullable
   */
  itemVolumeUnit?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * SAP Unit Code for Item Volume.
   * Maximum length: 3.
   * @nullable
   */
  itemVolumeSapUnit?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * ISO Unit Code for Item Volume.
   * Maximum length: 3.
   * @nullable
   */
  itemVolumeIsoUnit?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Target Value for Outline Agreement in Document Currency.
   * @nullable
   */
  outlineAgreementTargetAmount?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * SD Document Currency.
   * Maximum length: 5.
   * @nullable
   */
  transactionCurrency?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Net Value of the Document Item in Document Currency.
   * @nullable
   */
  netAmount?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Material Group.
   * Maximum length: 9.
   * @nullable
   */
  materialGroup?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Product Price Group.
   * Maximum length: 2.
   * @nullable
   */
  materialPricingGroup?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Batch Number.
   * Maximum length: 10.
   * @nullable
   */
  batch?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Plant (Own or External).
   * Maximum length: 4.
   * @nullable
   */
  productionPlant?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Storage Location.
   * Maximum length: 4.
   * @nullable
   */
  storageLocation?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Shipping Point / Receiving Point.
   * Maximum length: 4.
   * @nullable
   */
  shippingPoint?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Incoterms (Part 1).
   * Maximum length: 3.
   * @nullable
   */
  incotermsClassification?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Incoterms (Part 2).
   * Maximum length: 28.
   * @nullable
   */
  incotermsTransferLocation?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Incoterms Location 1.
   * Maximum length: 70.
   * @nullable
   */
  incotermsLocation1?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Incoterms Location 2.
   * Maximum length: 70.
   * @nullable
   */
  incotermsLocation2?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Key for Terms of Payment.
   * Maximum length: 4.
   * @nullable
   */
  customerPaymentTerms?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Reason for Rejection of Sales Documents.
   * Maximum length: 2.
   * @nullable
   */
  salesDocumentRjcnReason?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Billing Block for Item.
   * Maximum length: 2.
   * @nullable
   */
  itemBillingBlockReason?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Work Breakdown Structure Element (WBS Element).
   * Maximum length: 24.
   * @nullable
   */
  wbsElement?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Profit Center.
   * Maximum length: 10.
   * @nullable
   */
  profitCenter?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Document Number of Reference Document.
   * Maximum length: 10.
   * @nullable
   */
  referenceSdDocument?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Item Number of the Reference Item.
   * Maximum length: 6.
   * @nullable
   */
  referenceSdDocumentItem?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Overall Processing Status (Item).
   * Maximum length: 1.
   * @nullable
   */
  sdProcessStatus?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Contract Start Date.
   * @nullable
   */
  salesContractValidityStartDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  /**
   * Contract End Date.
   * @nullable
   */
  salesContractValidityEndDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  /**
   * Validity Period of Contract.
   * Maximum length: 3.
   * @nullable
   */
  nmbrOfSalesContractValdtyPerd?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Unit of Validity Period of Contract.
   * Maximum length: 1.
   * @nullable
   */
  salesContractValidityPerdUnit?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Validity Period Category of Contract.
   * Maximum length: 2.
   * @nullable
   */
  salesContractValidityPerdCat?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Date on Which Contract Is Signed.
   * @nullable
   */
  salesContractSignedDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  /**
   * Action at end of contract.
   * Maximum length: 4.
   * @nullable
   */
  salesContractFollowUpAction?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Date for Action.
   * @nullable
   */
  slsContractFollowUpActionDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  /**
   * Subtotal 1 from Pricing Procedure for Price Element.
   * @nullable
   */
  subtotal1Amount?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Subtotal 2 from Pricing Procedure for Price Element.
   * @nullable
   */
  subtotal2Amount?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Subtotal 3 from Pricing Procedure for Price Element.
   * @nullable
   */
  subtotal3Amount?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Subtotal 4 from Pricing Procedure for Price Element.
   * @nullable
   */
  subtotal4Amount?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Subtotal 5 from Pricing Procedure for Price Element.
   * @nullable
   */
  subtotal5Amount?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Subtotal 6 from Pricing Procedure for Price Element.
   * @nullable
   */
  subtotal6Amount?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Released Quantity on Sales Contract Item.
   * @nullable
   */
  slsContrItemReleasedQuantity?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Released Quantity Unit on Sales Contract Item.
   * Maximum length: 3.
   * @nullable
   */
  slsContrItmReldQuantityUnit?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * One-to-many navigation property to the {@link SalesContractItemPartner} entity.
   */
  toPartner: SalesContractItemPartner<T>[];
  /**
   * One-to-many navigation property to the {@link SalesContractItemPrcgElmnt} entity.
   */
  toPricingElement: SalesContractItemPrcgElmnt<T>[];
  /**
   * One-to-one navigation property to the {@link SalesContract} entity.
   */
  toSalesContract?: SalesContract<T> | null;
  /**
   * One-to-many navigation property to the {@link SalesContractItemText} entity.
   */
  toText: SalesContractItemText<T>[];
  constructor(_entityApi: SalesContractItemApi<T>);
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
