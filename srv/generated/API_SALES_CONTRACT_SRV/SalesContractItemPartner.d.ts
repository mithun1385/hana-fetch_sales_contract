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
import type { SalesContractItemPartnerApi } from './SalesContractItemPartnerApi';
import { SalesContract, SalesContractType } from './SalesContract';
import { SalesContractItem, SalesContractItemType } from './SalesContractItem';
/**
 * This class represents the entity "A_SalesContractItemPartner" of service "API_SALES_CONTRACT_SRV".
 */
export declare class SalesContractItemPartner<
  T extends DeSerializers = DefaultDeSerializers
>
  extends Entity
  implements SalesContractItemPartnerType<T>
{
  /**
   * Technical entity name for SalesContractItemPartner.
   */
  static _entityName: string;
  /**
   * Default url path for the according service.
   */
  static _defaultBasePath: string;
  /**
   * All key fields of the SalesContractItemPartner entity.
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
   * Partner Function.
   * Maximum length: 2.
   */
  partnerFunction: DeserializedType<T, 'Edm.String'>;
  /**
   * Partner Function.
   * Maximum length: 2.
   * @nullable
   */
  partnerFunctionInternalCode?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Customer Number.
   * Maximum length: 10.
   * @nullable
   */
  customer?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Account Number of Supplier.
   * Maximum length: 10.
   * @nullable
   */
  supplier?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Personnel Number.
   * Maximum length: 8.
   * @nullable
   */
  personnel?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Number of Contact Person.
   * Maximum length: 10.
   * @nullable
   */
  contactPerson?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Business Partner Number.
   * Maximum length: 10.
   * @nullable
   */
  referenceBusinessPartner?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * One-to-one navigation property to the {@link SalesContract} entity.
   */
  toSalesContract?: SalesContract<T> | null;
  /**
   * One-to-one navigation property to the {@link SalesContractItem} entity.
   */
  toSalesContractItem?: SalesContractItem<T> | null;
  constructor(_entityApi: SalesContractItemPartnerApi<T>);
}
export interface SalesContractItemPartnerType<
  T extends DeSerializers = DefaultDeSerializers
> {
  salesContract: DeserializedType<T, 'Edm.String'>;
  salesContractItem: DeserializedType<T, 'Edm.String'>;
  partnerFunction: DeserializedType<T, 'Edm.String'>;
  partnerFunctionInternalCode?: DeserializedType<T, 'Edm.String'> | null;
  customer?: DeserializedType<T, 'Edm.String'> | null;
  supplier?: DeserializedType<T, 'Edm.String'> | null;
  personnel?: DeserializedType<T, 'Edm.String'> | null;
  contactPerson?: DeserializedType<T, 'Edm.String'> | null;
  referenceBusinessPartner?: DeserializedType<T, 'Edm.String'> | null;
  toSalesContract?: SalesContractType<T> | null;
  toSalesContractItem?: SalesContractItemType<T> | null;
}
