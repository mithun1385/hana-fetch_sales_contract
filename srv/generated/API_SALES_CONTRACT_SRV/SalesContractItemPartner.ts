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
export class SalesContractItemPartner<
  T extends DeSerializers = DefaultDeSerializers
>
  extends Entity
  implements SalesContractItemPartnerType<T>
{
  /**
   * Technical entity name for SalesContractItemPartner.
   */
  static override _entityName = 'A_SalesContractItemPartner';
  /**
   * Default url path for the according service.
   */
  static override _defaultBasePath =
    '/sap/opu/odata/sap/API_SALES_CONTRACT_SRV';
  /**
   * All key fields of the SalesContractItemPartner entity.
   */
  static _keys = ['SalesContract', 'SalesContractItem', 'PartnerFunction'];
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
   * Partner Function.
   * Maximum length: 2.
   */
  declare partnerFunction: DeserializedType<T, 'Edm.String'>;
  /**
   * Partner Function.
   * Maximum length: 2.
   * @nullable
   */
  declare partnerFunctionInternalCode?: DeserializedType<
    T,
    'Edm.String'
  > | null;
  /**
   * Customer Number.
   * Maximum length: 10.
   * @nullable
   */
  declare customer?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Account Number of Supplier.
   * Maximum length: 10.
   * @nullable
   */
  declare supplier?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Personnel Number.
   * Maximum length: 8.
   * @nullable
   */
  declare personnel?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Number of Contact Person.
   * Maximum length: 10.
   * @nullable
   */
  declare contactPerson?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Business Partner Number.
   * Maximum length: 10.
   * @nullable
   */
  declare referenceBusinessPartner?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * One-to-one navigation property to the {@link SalesContract} entity.
   */
  declare toSalesContract?: SalesContract<T> | null;
  /**
   * One-to-one navigation property to the {@link SalesContractItem} entity.
   */
  declare toSalesContractItem?: SalesContractItem<T> | null;

  constructor(_entityApi: SalesContractItemPartnerApi<T>) {
    super(_entityApi);
  }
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
