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
import { SalesContractPrcgElmnt } from './SalesContractPrcgElmnt';

/**
 * Request builder class for operations supported on the {@link SalesContractPrcgElmnt} entity.
 */
export class SalesContractPrcgElmntRequestBuilder<
  T extends DeSerializers = DefaultDeSerializers
> extends RequestBuilder<SalesContractPrcgElmnt<T>, T> {
  /**
   * Returns a request builder for querying all `SalesContractPrcgElmnt` entities.
   * @returns A request builder for creating requests to retrieve all `SalesContractPrcgElmnt` entities.
   */
  getAll(): GetAllRequestBuilder<SalesContractPrcgElmnt<T>, T> {
    return new GetAllRequestBuilder<SalesContractPrcgElmnt<T>, T>(
      this.entityApi
    );
  }

  /**
   * Returns a request builder for retrieving one `SalesContractPrcgElmnt` entity based on its keys.
   * @param salesContract Key property. See {@link SalesContractPrcgElmnt.salesContract}.
   * @param pricingProcedureStep Key property. See {@link SalesContractPrcgElmnt.pricingProcedureStep}.
   * @param pricingProcedureCounter Key property. See {@link SalesContractPrcgElmnt.pricingProcedureCounter}.
   * @returns A request builder for creating requests to retrieve one `SalesContractPrcgElmnt` entity based on its keys.
   */
  getByKey(
    salesContract: DeserializedType<T, 'Edm.String'>,
    pricingProcedureStep: DeserializedType<T, 'Edm.String'>,
    pricingProcedureCounter: DeserializedType<T, 'Edm.String'>
  ): GetByKeyRequestBuilder<SalesContractPrcgElmnt<T>, T> {
    return new GetByKeyRequestBuilder<SalesContractPrcgElmnt<T>, T>(
      this.entityApi,
      {
        SalesContract: salesContract,
        PricingProcedureStep: pricingProcedureStep,
        PricingProcedureCounter: pricingProcedureCounter
      }
    );
  }

  /**
   * Returns a request builder for updating an entity of type `SalesContractPrcgElmnt`.
   * @param entity The entity to be updated
   * @returns A request builder for creating requests that update an entity of type `SalesContractPrcgElmnt`.
   */
  update(
    entity: SalesContractPrcgElmnt<T>
  ): UpdateRequestBuilder<SalesContractPrcgElmnt<T>, T> {
    return new UpdateRequestBuilder<SalesContractPrcgElmnt<T>, T>(
      this.entityApi,
      entity
    );
  }

  /**
   * Returns a request builder for deleting an entity of type `SalesContractPrcgElmnt`.
   * @param salesContract Key property. See {@link SalesContractPrcgElmnt.salesContract}.
   * @param pricingProcedureStep Key property. See {@link SalesContractPrcgElmnt.pricingProcedureStep}.
   * @param pricingProcedureCounter Key property. See {@link SalesContractPrcgElmnt.pricingProcedureCounter}.
   * @returns A request builder for creating requests that delete an entity of type `SalesContractPrcgElmnt`.
   */
  delete(
    salesContract: string,
    pricingProcedureStep: string,
    pricingProcedureCounter: string
  ): DeleteRequestBuilder<SalesContractPrcgElmnt<T>, T>;
  /**
   * Returns a request builder for deleting an entity of type `SalesContractPrcgElmnt`.
   * @param entity Pass the entity to be deleted.
   * @returns A request builder for creating requests that delete an entity of type `SalesContractPrcgElmnt` by taking the entity as a parameter.
   */
  delete(
    entity: SalesContractPrcgElmnt<T>
  ): DeleteRequestBuilder<SalesContractPrcgElmnt<T>, T>;
  delete(
    salesContractOrEntity: any,
    pricingProcedureStep?: string,
    pricingProcedureCounter?: string
  ): DeleteRequestBuilder<SalesContractPrcgElmnt<T>, T> {
    return new DeleteRequestBuilder<SalesContractPrcgElmnt<T>, T>(
      this.entityApi,
      salesContractOrEntity instanceof SalesContractPrcgElmnt
        ? salesContractOrEntity
        : {
            SalesContract: salesContractOrEntity!,
            PricingProcedureStep: pricingProcedureStep!,
            PricingProcedureCounter: pricingProcedureCounter!
          }
    );
  }
}
