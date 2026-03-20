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
import { SalesContractPartner } from './SalesContractPartner';

/**
 * Request builder class for operations supported on the {@link SalesContractPartner} entity.
 */
export class SalesContractPartnerRequestBuilder<
  T extends DeSerializers = DefaultDeSerializers
> extends RequestBuilder<SalesContractPartner<T>, T> {
  /**
   * Returns a request builder for querying all `SalesContractPartner` entities.
   * @returns A request builder for creating requests to retrieve all `SalesContractPartner` entities.
   */
  getAll(): GetAllRequestBuilder<SalesContractPartner<T>, T> {
    return new GetAllRequestBuilder<SalesContractPartner<T>, T>(this.entityApi);
  }

  /**
   * Returns a request builder for retrieving one `SalesContractPartner` entity based on its keys.
   * @param salesContract Key property. See {@link SalesContractPartner.salesContract}.
   * @param partnerFunction Key property. See {@link SalesContractPartner.partnerFunction}.
   * @returns A request builder for creating requests to retrieve one `SalesContractPartner` entity based on its keys.
   */
  getByKey(
    salesContract: DeserializedType<T, 'Edm.String'>,
    partnerFunction: DeserializedType<T, 'Edm.String'>
  ): GetByKeyRequestBuilder<SalesContractPartner<T>, T> {
    return new GetByKeyRequestBuilder<SalesContractPartner<T>, T>(
      this.entityApi,
      {
        SalesContract: salesContract,
        PartnerFunction: partnerFunction
      }
    );
  }

  /**
   * Returns a request builder for updating an entity of type `SalesContractPartner`.
   * @param entity The entity to be updated
   * @returns A request builder for creating requests that update an entity of type `SalesContractPartner`.
   */
  update(
    entity: SalesContractPartner<T>
  ): UpdateRequestBuilder<SalesContractPartner<T>, T> {
    return new UpdateRequestBuilder<SalesContractPartner<T>, T>(
      this.entityApi,
      entity
    );
  }

  /**
   * Returns a request builder for deleting an entity of type `SalesContractPartner`.
   * @param salesContract Key property. See {@link SalesContractPartner.salesContract}.
   * @param partnerFunction Key property. See {@link SalesContractPartner.partnerFunction}.
   * @returns A request builder for creating requests that delete an entity of type `SalesContractPartner`.
   */
  delete(
    salesContract: string,
    partnerFunction: string
  ): DeleteRequestBuilder<SalesContractPartner<T>, T>;
  /**
   * Returns a request builder for deleting an entity of type `SalesContractPartner`.
   * @param entity Pass the entity to be deleted.
   * @returns A request builder for creating requests that delete an entity of type `SalesContractPartner` by taking the entity as a parameter.
   */
  delete(
    entity: SalesContractPartner<T>
  ): DeleteRequestBuilder<SalesContractPartner<T>, T>;
  delete(
    salesContractOrEntity: any,
    partnerFunction?: string
  ): DeleteRequestBuilder<SalesContractPartner<T>, T> {
    return new DeleteRequestBuilder<SalesContractPartner<T>, T>(
      this.entityApi,
      salesContractOrEntity instanceof SalesContractPartner
        ? salesContractOrEntity
        : {
            SalesContract: salesContractOrEntity!,
            PartnerFunction: partnerFunction!
          }
    );
  }
}
