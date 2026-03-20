/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
import {
  DeSerializers,
  DefaultDeSerializers,
  DeleteRequestBuilder,
  DeserializedType,
  GetAllRequestBuilder,
  GetByKeyRequestBuilder,
  RequestBuilder,
  UpdateRequestBuilder
} from '@sap-cloud-sdk/odata-v2';
import { SalesContractItemPrcgElmnt } from './SalesContractItemPrcgElmnt';

/**
 * Request builder class for operations supported on the {@link SalesContractItemPrcgElmnt} entity.
 */
export class SalesContractItemPrcgElmntRequestBuilder<
  T extends DeSerializers = DefaultDeSerializers
> extends RequestBuilder<SalesContractItemPrcgElmnt<T>, T> {
  /**
   * Returns a request builder for querying all `SalesContractItemPrcgElmnt` entities.
   * @returns A request builder for creating requests to retrieve all `SalesContractItemPrcgElmnt` entities.
   */
  getAll(): GetAllRequestBuilder<SalesContractItemPrcgElmnt<T>, T> {
    return new GetAllRequestBuilder<SalesContractItemPrcgElmnt<T>, T>(
      this.entityApi
    );
  }

  /**
   * Returns a request builder for retrieving one `SalesContractItemPrcgElmnt` entity based on its keys.
   * @param salesContract Key property. See {@link SalesContractItemPrcgElmnt.salesContract}.
   * @param salesContractItem Key property. See {@link SalesContractItemPrcgElmnt.salesContractItem}.
   * @param pricingProcedureStep Key property. See {@link SalesContractItemPrcgElmnt.pricingProcedureStep}.
   * @param pricingProcedureCounter Key property. See {@link SalesContractItemPrcgElmnt.pricingProcedureCounter}.
   * @returns A request builder for creating requests to retrieve one `SalesContractItemPrcgElmnt` entity based on its keys.
   */
  getByKey(
    salesContract: DeserializedType<T, 'Edm.String'>,
    salesContractItem: DeserializedType<T, 'Edm.String'>,
    pricingProcedureStep: DeserializedType<T, 'Edm.String'>,
    pricingProcedureCounter: DeserializedType<T, 'Edm.String'>
  ): GetByKeyRequestBuilder<SalesContractItemPrcgElmnt<T>, T> {
    return new GetByKeyRequestBuilder<SalesContractItemPrcgElmnt<T>, T>(
      this.entityApi,
      {
        SalesContract: salesContract,
        SalesContractItem: salesContractItem,
        PricingProcedureStep: pricingProcedureStep,
        PricingProcedureCounter: pricingProcedureCounter
      }
    );
  }

  /**
   * Returns a request builder for updating an entity of type `SalesContractItemPrcgElmnt`.
   * @param entity The entity to be updated
   * @returns A request builder for creating requests that update an entity of type `SalesContractItemPrcgElmnt`.
   */
  update(
    entity: SalesContractItemPrcgElmnt<T>
  ): UpdateRequestBuilder<SalesContractItemPrcgElmnt<T>, T> {
    return new UpdateRequestBuilder<SalesContractItemPrcgElmnt<T>, T>(
      this.entityApi,
      entity
    );
  }

  /**
   * Returns a request builder for deleting an entity of type `SalesContractItemPrcgElmnt`.
   * @param salesContract Key property. See {@link SalesContractItemPrcgElmnt.salesContract}.
   * @param salesContractItem Key property. See {@link SalesContractItemPrcgElmnt.salesContractItem}.
   * @param pricingProcedureStep Key property. See {@link SalesContractItemPrcgElmnt.pricingProcedureStep}.
   * @param pricingProcedureCounter Key property. See {@link SalesContractItemPrcgElmnt.pricingProcedureCounter}.
   * @returns A request builder for creating requests that delete an entity of type `SalesContractItemPrcgElmnt`.
   */
  delete(
    salesContract: string,
    salesContractItem: string,
    pricingProcedureStep: string,
    pricingProcedureCounter: string
  ): DeleteRequestBuilder<SalesContractItemPrcgElmnt<T>, T>;
  /**
   * Returns a request builder for deleting an entity of type `SalesContractItemPrcgElmnt`.
   * @param entity Pass the entity to be deleted.
   * @returns A request builder for creating requests that delete an entity of type `SalesContractItemPrcgElmnt` by taking the entity as a parameter.
   */
  delete(
    entity: SalesContractItemPrcgElmnt<T>
  ): DeleteRequestBuilder<SalesContractItemPrcgElmnt<T>, T>;
  delete(
    salesContractOrEntity: any,
    salesContractItem?: string,
    pricingProcedureStep?: string,
    pricingProcedureCounter?: string
  ): DeleteRequestBuilder<SalesContractItemPrcgElmnt<T>, T> {
    return new DeleteRequestBuilder<SalesContractItemPrcgElmnt<T>, T>(
      this.entityApi,
      salesContractOrEntity instanceof SalesContractItemPrcgElmnt
        ? salesContractOrEntity
        : {
            SalesContract: salesContractOrEntity!,
            SalesContractItem: salesContractItem!,
            PricingProcedureStep: pricingProcedureStep!,
            PricingProcedureCounter: pricingProcedureCounter!
          }
    );
  }
}
