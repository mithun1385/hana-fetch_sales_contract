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
import type { SalesContractApi } from './SalesContractApi';
import { SalesContractItem, SalesContractItemType } from './SalesContractItem';
import {
  SalesContractPartner,
  SalesContractPartnerType
} from './SalesContractPartner';
import {
  SalesContractPrcgElmnt,
  SalesContractPrcgElmntType
} from './SalesContractPrcgElmnt';
import { SalesContractText, SalesContractTextType } from './SalesContractText';
/**
 * This class represents the entity "A_SalesContract" of service "API_SALES_CONTRACT_SRV".
 */
export declare class SalesContract<
  T extends DeSerializers = DefaultDeSerializers
>
  extends Entity
  implements SalesContractType<T>
{
  /**
   * Technical entity name for SalesContract.
   */
  static _entityName: string;
  /**
   * Default url path for the according service.
   */
  static _defaultBasePath: string;
  /**
   * All key fields of the SalesContract entity.
   */
  static _keys: string[];
  /**
   * Sales Contract.
   * Maximum length: 10.
   */
  salesContract: DeserializedType<T, 'Edm.String'>;
  /**
   * Sales Contract Type.
   * Maximum length: 4.
   * @nullable
   */
  salesContractType?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Sales Organization.
   * Maximum length: 4.
   * @nullable
   */
  salesOrganization?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Distribution Channel.
   * Maximum length: 2.
   * @nullable
   */
  distributionChannel?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Division.
   * Maximum length: 2.
   * @nullable
   */
  organizationDivision?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Sales Group.
   * Maximum length: 3.
   * @nullable
   */
  salesGroup?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Sales Office.
   * Maximum length: 4.
   * @nullable
   */
  salesOffice?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Sales District.
   * Maximum length: 6.
   * @nullable
   */
  salesDistrict?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Sold-to Party.
   * Maximum length: 10.
   * @nullable
   */
  soldToParty?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Record Creation Date.
   * @nullable
   */
  creationDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  /**
   * Name of Person Responsible for Creating the Object.
   * Maximum length: 12.
   * @nullable
   */
  createdByUser?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Last Changed On.
   * @nullable
   */
  lastChangeDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  /**
   * UTC Time Stamp in Long Form (YYYYMMDDhhmmssmmmuuun).
   * @nullable
   */
  lastChangeDateTime?: DeserializedType<T, 'Edm.DateTimeOffset'> | null;
  /**
   * Customer Reference.
   * Maximum length: 35.
   * @nullable
   */
  purchaseOrderByCustomer?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Customer Purchase Order Type.
   * Maximum length: 4.
   * @nullable
   */
  customerPurchaseOrderType?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Customer Reference Date.
   * @nullable
   */
  customerPurchaseOrderDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  /**
   * Document Date (Date Received/Sent).
   * @nullable
   */
  salesContractDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  /**
   * Net Value of the Sales Document in Document Currency.
   * @nullable
   */
  totalNetAmount?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * SD Document Currency.
   * Maximum length: 5.
   * @nullable
   */
  transactionCurrency?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Order Reason (Reason for the Business Transaction).
   * Maximum length: 3.
   * @nullable
   */
  sdDocumentReason?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Date for Pricing and Exchange Rate.
   * @nullable
   */
  pricingDate?: DeserializedType<T, 'Edm.DateTime'> | null;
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
   * Incoterms Version.
   * Maximum length: 4.
   * @nullable
   */
  incotermsVersion?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Key for Terms of Payment.
   * Maximum length: 4.
   * @nullable
   */
  customerPaymentTerms?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Payment Method.
   * Maximum length: 1.
   * @nullable
   */
  paymentMethod?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Valid-From Date (Outline Agreements, Product Proposals).
   * @nullable
   */
  salesContractValidityStartDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  /**
   * Valid-To Date (Outline Agreements, Product Proposals).
   * @nullable
   */
  salesContractValidityEndDate?: DeserializedType<T, 'Edm.DateTime'> | null;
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
   * Validity Period of Contract.
   * Maximum length: 3.
   * @nullable
   */
  nmbrOfSalesContractValdtyPerd?: DeserializedType<T, 'Edm.String'> | null;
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
   * Manual Completion of Contract.
   * Maximum length: 1.
   * @nullable
   */
  contractManualCompletion?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Document Number of Reference Document.
   * Maximum length: 10.
   * @nullable
   */
  referenceSdDocument?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Reference Document Category.
   * Maximum length: 4.
   * @nullable
   */
  referenceSdDocumentCategory?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Document Approval Status.
   * Maximum length: 1.
   * @nullable
   */
  salesDocApprovalStatus?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Approval Request Reason ID.
   * Maximum length: 4.
   * @nullable
   */
  salesContractApprovalReason?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Overall Processing Status (Header/All Items).
   * Maximum length: 1.
   * @nullable
   */
  overallSdProcessStatus?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Overall Status of Credit Checks.
   * Maximum length: 1.
   * @nullable
   */
  totalCreditCheckStatus?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Rejection Status (All Items).
   * Maximum length: 1.
   * @nullable
   */
  overallSdDocumentRejectionSts?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * One-to-many navigation property to the {@link SalesContractItem} entity.
   */
  toItem: SalesContractItem<T>[];
  /**
   * One-to-many navigation property to the {@link SalesContractPartner} entity.
   */
  toPartner: SalesContractPartner<T>[];
  /**
   * One-to-many navigation property to the {@link SalesContractPrcgElmnt} entity.
   */
  toPricingElement: SalesContractPrcgElmnt<T>[];
  /**
   * One-to-many navigation property to the {@link SalesContractText} entity.
   */
  toText: SalesContractText<T>[];
  constructor(_entityApi: SalesContractApi<T>);
}
export interface SalesContractType<
  T extends DeSerializers = DefaultDeSerializers
> {
  salesContract: DeserializedType<T, 'Edm.String'>;
  salesContractType?: DeserializedType<T, 'Edm.String'> | null;
  salesOrganization?: DeserializedType<T, 'Edm.String'> | null;
  distributionChannel?: DeserializedType<T, 'Edm.String'> | null;
  organizationDivision?: DeserializedType<T, 'Edm.String'> | null;
  salesGroup?: DeserializedType<T, 'Edm.String'> | null;
  salesOffice?: DeserializedType<T, 'Edm.String'> | null;
  salesDistrict?: DeserializedType<T, 'Edm.String'> | null;
  soldToParty?: DeserializedType<T, 'Edm.String'> | null;
  creationDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  createdByUser?: DeserializedType<T, 'Edm.String'> | null;
  lastChangeDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  lastChangeDateTime?: DeserializedType<T, 'Edm.DateTimeOffset'> | null;
  purchaseOrderByCustomer?: DeserializedType<T, 'Edm.String'> | null;
  customerPurchaseOrderType?: DeserializedType<T, 'Edm.String'> | null;
  customerPurchaseOrderDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  salesContractDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  totalNetAmount?: DeserializedType<T, 'Edm.Decimal'> | null;
  transactionCurrency?: DeserializedType<T, 'Edm.String'> | null;
  sdDocumentReason?: DeserializedType<T, 'Edm.String'> | null;
  pricingDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  incotermsClassification?: DeserializedType<T, 'Edm.String'> | null;
  incotermsTransferLocation?: DeserializedType<T, 'Edm.String'> | null;
  incotermsLocation1?: DeserializedType<T, 'Edm.String'> | null;
  incotermsLocation2?: DeserializedType<T, 'Edm.String'> | null;
  incotermsVersion?: DeserializedType<T, 'Edm.String'> | null;
  customerPaymentTerms?: DeserializedType<T, 'Edm.String'> | null;
  paymentMethod?: DeserializedType<T, 'Edm.String'> | null;
  salesContractValidityStartDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  salesContractValidityEndDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  salesContractValidityPerdUnit?: DeserializedType<T, 'Edm.String'> | null;
  salesContractValidityPerdCat?: DeserializedType<T, 'Edm.String'> | null;
  salesContractSignedDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  nmbrOfSalesContractValdtyPerd?: DeserializedType<T, 'Edm.String'> | null;
  salesContractFollowUpAction?: DeserializedType<T, 'Edm.String'> | null;
  slsContractFollowUpActionDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  contractManualCompletion?: DeserializedType<T, 'Edm.String'> | null;
  referenceSdDocument?: DeserializedType<T, 'Edm.String'> | null;
  referenceSdDocumentCategory?: DeserializedType<T, 'Edm.String'> | null;
  salesDocApprovalStatus?: DeserializedType<T, 'Edm.String'> | null;
  salesContractApprovalReason?: DeserializedType<T, 'Edm.String'> | null;
  overallSdProcessStatus?: DeserializedType<T, 'Edm.String'> | null;
  totalCreditCheckStatus?: DeserializedType<T, 'Edm.String'> | null;
  overallSdDocumentRejectionSts?: DeserializedType<T, 'Edm.String'> | null;
  toItem: SalesContractItemType<T>[];
  toPartner: SalesContractPartnerType<T>[];
  toPricingElement: SalesContractPrcgElmntType<T>[];
  toText: SalesContractTextType<T>[];
}
