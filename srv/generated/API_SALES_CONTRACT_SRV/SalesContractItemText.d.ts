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
import type { SalesContractItemTextApi } from './SalesContractItemTextApi';
import { SalesContract, SalesContractType } from './SalesContract';
import { SalesContractItem, SalesContractItemType } from './SalesContractItem';
/**
 * This class represents the entity "A_SalesContractItemText" of service "API_SALES_CONTRACT_SRV".
 */
export declare class SalesContractItemText<
  T extends DeSerializers = DefaultDeSerializers
>
  extends Entity
  implements SalesContractItemTextType<T>
{
  /**
   * Technical entity name for SalesContractItemText.
   */
  static _entityName: string;
  /**
   * Default url path for the according service.
   */
  static _defaultBasePath: string;
  /**
   * All key fields of the SalesContractItemText entity.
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
   * Language Key.
   * Maximum length: 2.
   */
  language: DeserializedType<T, 'Edm.String'>;
  /**
   * Text ID.
   * Maximum length: 4.
   */
  longTextId: DeserializedType<T, 'Edm.String'>;
  /**
   * String.
   * @nullable
   */
  longText?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * One-to-one navigation property to the {@link SalesContract} entity.
   */
  toSalesContract?: SalesContract<T> | null;
  /**
   * One-to-one navigation property to the {@link SalesContractItem} entity.
   */
  toSalesContractItem?: SalesContractItem<T> | null;
  constructor(_entityApi: SalesContractItemTextApi<T>);
}
export interface SalesContractItemTextType<
  T extends DeSerializers = DefaultDeSerializers
> {
  salesContract: DeserializedType<T, 'Edm.String'>;
  salesContractItem: DeserializedType<T, 'Edm.String'>;
  language: DeserializedType<T, 'Edm.String'>;
  longTextId: DeserializedType<T, 'Edm.String'>;
  longText?: DeserializedType<T, 'Edm.String'> | null;
  toSalesContract?: SalesContractType<T> | null;
  toSalesContractItem?: SalesContractItemType<T> | null;
}
