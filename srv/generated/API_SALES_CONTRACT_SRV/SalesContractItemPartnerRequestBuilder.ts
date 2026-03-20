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
import { SalesContractItemPartner } from './SalesContractItemPartner';

/**
 * Request builder class for operations supported on the {@link SalesContractItemPartner} entity.
 */
export class SalesContractItemPartnerRequestBuilder<
  T extends DeSerializers = DefaultDeSerializers
> extends RequestBuilder<SalesContractItemPartner<T>, T> {
  /**
   * Returns a request builder for querying all `SalesContractItemPartner` entities.
   * @returns A request builder for creating requests to retrieve all `SalesContractItemPartner` entities.
   */
  getAll(): GetAllRequestBuilder<SalesContractItemPartner<T>, T> {
    return new GetAllRequestBuilder<SalesContractItemPartner<T>, T>(
      this.entityApi
    );
  }

  /**
   * Returns a request builder for retrieving one `SalesContractItemPartner` entity based on its keys.
   * @param salesContract Key property. See {@link SalesContractItemPartner.salesContract}.
   * @param salesContractItem Key property. See {@link SalesContractItemPartner.salesContractItem}.
   * @param partnerFunction Key property. See {@link SalesContractItemPartner.partnerFunction}.
   * @returns A request builder for creating requests to retrieve one `SalesContractItemPartner` entity based on its keys.
   */
  getByKey(
    salesContract: DeserializedType<T, 'Edm.String'>,
    salesContractItem: DeserializedType<T, 'Edm.String'>,
    partnerFunction: DeserializedType<T, 'Edm.String'>
  ): GetByKeyRequestBuilder<SalesContractItemPartner<T>, T> {
    return new GetByKeyRequestBuilder<SalesContractItemPartner<T>, T>(
      this.entityApi,
      {
        SalesContract: salesContract,
        SalesContractItem: salesContractItem,
        PartnerFunction: partnerFunction
      }
    );
  }

  /**
   * Returns a request builder for updating an entity of type `SalesContractItemPartner`.
   * @param entity The entity to be updated
   * @returns A request builder for creating requests that update an entity of type `SalesContractItemPartner`.
   */
  update(
    entity: SalesContractItemPartner<T>
  ): UpdateRequestBuilder<SalesContractItemPartner<T>, T> {
    return new UpdateRequestBuilder<SalesContractItemPartner<T>, T>(
      this.entityApi,
      entity
    );
  }

  /**
   * Returns a request builder for deleting an entity of type `SalesContractItemPartner`.
   * @param salesContract Key property. See {@link SalesContractItemPartner.salesContract}.
   * @param salesContractItem Key property. See {@link SalesContractItemPartner.salesContractItem}.
   * @param partnerFunction Key property. See {@link SalesContractItemPartner.partnerFunction}.
   * @returns A request builder for creating requests that delete an entity of type `SalesContractItemPartner`.
   */
  delete(
    salesContract: string,
    salesContractItem: string,
    partnerFunction: string
  ): DeleteRequestBuilder<SalesContractItemPartner<T>, T>;
  /**
   * Returns a request builder for deleting an entity of type `SalesContractItemPartner`.
   * @param entity Pass the entity to be deleted.
   * @returns A request builder for creating requests that delete an entity of type `SalesContractItemPartner` by taking the entity as a parameter.
   */
  delete(
    entity: SalesContractItemPartner<T>
  ): DeleteRequestBuilder<SalesContractItemPartner<T>, T>;
  delete(
    salesContractOrEntity: any,
    salesContractItem?: string,
    partnerFunction?: string
  ): DeleteRequestBuilder<SalesContractItemPartner<T>, T> {
    return new DeleteRequestBuilder<SalesContractItemPartner<T>, T>(
      this.entityApi,
      salesContractOrEntity instanceof SalesContractItemPartner
        ? salesContractOrEntity
        : {
            SalesContract: salesContractOrEntity!,
            SalesContractItem: salesContractItem!,
            PartnerFunction: partnerFunction!
          }
    );
  }
}
