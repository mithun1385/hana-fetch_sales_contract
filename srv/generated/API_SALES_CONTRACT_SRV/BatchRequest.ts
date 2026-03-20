/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
import {
  CreateRequestBuilder,
  DeleteRequestBuilder,
  DeSerializers,
  GetAllRequestBuilder,
  GetByKeyRequestBuilder,
  ODataBatchRequestBuilder,
  UpdateRequestBuilder,
  OperationRequestBuilder,
  BatchChangeSet
} from '@sap-cloud-sdk/odata-v2';
import { transformVariadicArgumentToArray } from '@sap-cloud-sdk/util';
import {
  SalesContract,
  SalesContractItem,
  SalesContractItemPartner,
  SalesContractItemPrcgElmnt,
  SalesContractItemText,
  SalesContractPartner,
  SalesContractPrcgElmnt,
  SalesContractText,
  ReleaseApprovalRequestParameters,
  RejectApprovalRequestParameters,
  FunctionResult
} from './index';

/**
 * Batch builder for operations supported on the Api Sales Contract Srv.
 * @param requests The requests of the batch.
 * @returns A request builder for batch.
 */
export function batch<DeSerializersT extends DeSerializers>(
  ...requests: Array<
    | ReadApiSalesContractSrvRequestBuilder<DeSerializersT>
    | BatchChangeSet<DeSerializersT>
  >
): ODataBatchRequestBuilder<DeSerializersT>;
export function batch<DeSerializersT extends DeSerializers>(
  requests: Array<
    | ReadApiSalesContractSrvRequestBuilder<DeSerializersT>
    | BatchChangeSet<DeSerializersT>
  >
): ODataBatchRequestBuilder<DeSerializersT>;
export function batch<DeSerializersT extends DeSerializers>(
  first:
    | undefined
    | ReadApiSalesContractSrvRequestBuilder<DeSerializersT>
    | BatchChangeSet<DeSerializersT>
    | Array<
        | ReadApiSalesContractSrvRequestBuilder<DeSerializersT>
        | BatchChangeSet<DeSerializersT>
      >,
  ...rest: Array<
    | ReadApiSalesContractSrvRequestBuilder<DeSerializersT>
    | BatchChangeSet<DeSerializersT>
  >
): ODataBatchRequestBuilder<DeSerializersT> {
  return new ODataBatchRequestBuilder(
    defaultApiSalesContractSrvPath,
    transformVariadicArgumentToArray(first, rest)
  );
}

/**
 * Change set constructor consists of write operations supported on the Api Sales Contract Srv.
 * @param requests The requests of the change set.
 * @returns A change set for batch.
 */
export function changeset<DeSerializersT extends DeSerializers>(
  ...requests: Array<WriteApiSalesContractSrvRequestBuilder<DeSerializersT>>
): BatchChangeSet<DeSerializersT>;
export function changeset<DeSerializersT extends DeSerializers>(
  requests: Array<WriteApiSalesContractSrvRequestBuilder<DeSerializersT>>
): BatchChangeSet<DeSerializersT>;
export function changeset<DeSerializersT extends DeSerializers>(
  first:
    | undefined
    | WriteApiSalesContractSrvRequestBuilder<DeSerializersT>
    | Array<WriteApiSalesContractSrvRequestBuilder<DeSerializersT>>,
  ...rest: Array<WriteApiSalesContractSrvRequestBuilder<DeSerializersT>>
): BatchChangeSet<DeSerializersT> {
  return new BatchChangeSet(transformVariadicArgumentToArray(first, rest));
}

export const defaultApiSalesContractSrvPath =
  '/sap/opu/odata/sap/API_SALES_CONTRACT_SRV';
export type ReadApiSalesContractSrvRequestBuilder<
  DeSerializersT extends DeSerializers
> =
  | GetAllRequestBuilder<SalesContract<DeSerializersT>, DeSerializersT>
  | GetAllRequestBuilder<SalesContractItem<DeSerializersT>, DeSerializersT>
  | GetAllRequestBuilder<
      SalesContractItemPartner<DeSerializersT>,
      DeSerializersT
    >
  | GetAllRequestBuilder<
      SalesContractItemPrcgElmnt<DeSerializersT>,
      DeSerializersT
    >
  | GetAllRequestBuilder<SalesContractItemText<DeSerializersT>, DeSerializersT>
  | GetAllRequestBuilder<SalesContractPartner<DeSerializersT>, DeSerializersT>
  | GetAllRequestBuilder<SalesContractPrcgElmnt<DeSerializersT>, DeSerializersT>
  | GetAllRequestBuilder<SalesContractText<DeSerializersT>, DeSerializersT>
  | GetByKeyRequestBuilder<SalesContract<DeSerializersT>, DeSerializersT>
  | GetByKeyRequestBuilder<SalesContractItem<DeSerializersT>, DeSerializersT>
  | GetByKeyRequestBuilder<
      SalesContractItemPartner<DeSerializersT>,
      DeSerializersT
    >
  | GetByKeyRequestBuilder<
      SalesContractItemPrcgElmnt<DeSerializersT>,
      DeSerializersT
    >
  | GetByKeyRequestBuilder<
      SalesContractItemText<DeSerializersT>,
      DeSerializersT
    >
  | GetByKeyRequestBuilder<SalesContractPartner<DeSerializersT>, DeSerializersT>
  | GetByKeyRequestBuilder<
      SalesContractPrcgElmnt<DeSerializersT>,
      DeSerializersT
    >
  | GetByKeyRequestBuilder<SalesContractText<DeSerializersT>, DeSerializersT>;
export type WriteApiSalesContractSrvRequestBuilder<
  DeSerializersT extends DeSerializers
> =
  | CreateRequestBuilder<SalesContract<DeSerializersT>, DeSerializersT>
  | UpdateRequestBuilder<SalesContract<DeSerializersT>, DeSerializersT>
  | DeleteRequestBuilder<SalesContract<DeSerializersT>, DeSerializersT>
  | CreateRequestBuilder<SalesContractItem<DeSerializersT>, DeSerializersT>
  | UpdateRequestBuilder<SalesContractItem<DeSerializersT>, DeSerializersT>
  | DeleteRequestBuilder<SalesContractItem<DeSerializersT>, DeSerializersT>
  | CreateRequestBuilder<
      SalesContractItemPartner<DeSerializersT>,
      DeSerializersT
    >
  | UpdateRequestBuilder<
      SalesContractItemPartner<DeSerializersT>,
      DeSerializersT
    >
  | DeleteRequestBuilder<
      SalesContractItemPartner<DeSerializersT>,
      DeSerializersT
    >
  | CreateRequestBuilder<
      SalesContractItemPrcgElmnt<DeSerializersT>,
      DeSerializersT
    >
  | UpdateRequestBuilder<
      SalesContractItemPrcgElmnt<DeSerializersT>,
      DeSerializersT
    >
  | DeleteRequestBuilder<
      SalesContractItemPrcgElmnt<DeSerializersT>,
      DeSerializersT
    >
  | CreateRequestBuilder<SalesContractItemText<DeSerializersT>, DeSerializersT>
  | UpdateRequestBuilder<SalesContractItemText<DeSerializersT>, DeSerializersT>
  | DeleteRequestBuilder<SalesContractItemText<DeSerializersT>, DeSerializersT>
  | CreateRequestBuilder<SalesContractPartner<DeSerializersT>, DeSerializersT>
  | UpdateRequestBuilder<SalesContractPartner<DeSerializersT>, DeSerializersT>
  | DeleteRequestBuilder<SalesContractPartner<DeSerializersT>, DeSerializersT>
  | CreateRequestBuilder<SalesContractPrcgElmnt<DeSerializersT>, DeSerializersT>
  | UpdateRequestBuilder<SalesContractPrcgElmnt<DeSerializersT>, DeSerializersT>
  | DeleteRequestBuilder<SalesContractPrcgElmnt<DeSerializersT>, DeSerializersT>
  | CreateRequestBuilder<SalesContractText<DeSerializersT>, DeSerializersT>
  | UpdateRequestBuilder<SalesContractText<DeSerializersT>, DeSerializersT>
  | DeleteRequestBuilder<SalesContractText<DeSerializersT>, DeSerializersT>
  | OperationRequestBuilder<
      DeSerializersT,
      ReleaseApprovalRequestParameters<DeSerializersT>,
      FunctionResult
    >
  | OperationRequestBuilder<
      DeSerializersT,
      RejectApprovalRequestParameters<DeSerializersT>,
      FunctionResult
    >;
