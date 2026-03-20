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
import type { SalesContractTextApi } from './SalesContractTextApi';
import { SalesContract, SalesContractType } from './SalesContract';

/**
 * This class represents the entity "A_SalesContractText" of service "API_SALES_CONTRACT_SRV".
 */
export class SalesContractText<T extends DeSerializers = DefaultDeSerializers>
  extends Entity
  implements SalesContractTextType<T>
{
  /**
   * Technical entity name for SalesContractText.
   */
  static override _entityName = 'A_SalesContractText';
  /**
   * Default url path for the according service.
   */
  static override _defaultBasePath =
    '/sap/opu/odata/sap/API_SALES_CONTRACT_SRV';
  /**
   * All key fields of the SalesContractText entity.
   */
  static _keys = ['SalesContract', 'Language', 'LongTextID'];
  /**
   * Sales Contract.
   * Maximum length: 10.
   */
  declare salesContract: DeserializedType<T, 'Edm.String'>;
  /**
   * Language Key.
   * Maximum length: 2.
   */
  declare language: DeserializedType<T, 'Edm.String'>;
  /**
   * Text ID.
   * Maximum length: 4.
   */
  declare longTextId: DeserializedType<T, 'Edm.String'>;
  /**
   * String.
   * @nullable
   */
  declare longText?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * One-to-one navigation property to the {@link SalesContract} entity.
   */
  declare toSalesContract?: SalesContract<T> | null;

  constructor(_entityApi: SalesContractTextApi<T>) {
    super(_entityApi);
  }
}

export interface SalesContractTextType<
  T extends DeSerializers = DefaultDeSerializers
> {
  salesContract: DeserializedType<T, 'Edm.String'>;
  language: DeserializedType<T, 'Edm.String'>;
  longTextId: DeserializedType<T, 'Edm.String'>;
  longText?: DeserializedType<T, 'Edm.String'> | null;
  toSalesContract?: SalesContractType<T> | null;
}
