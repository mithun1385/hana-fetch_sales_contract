/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
import { SalesContractApi } from './SalesContractApi';
import { SalesContractItemApi } from './SalesContractItemApi';
import { SalesContractItemPartnerApi } from './SalesContractItemPartnerApi';
import { SalesContractItemPrcgElmntApi } from './SalesContractItemPrcgElmntApi';
import { SalesContractItemTextApi } from './SalesContractItemTextApi';
import { SalesContractPartnerApi } from './SalesContractPartnerApi';
import { SalesContractPrcgElmntApi } from './SalesContractPrcgElmntApi';
import { SalesContractTextApi } from './SalesContractTextApi';
import {
  ReleaseApprovalRequestParameters,
  RejectApprovalRequestParameters
} from './operations';
import { Moment } from 'moment';
import {
  DeSerializers,
  DefaultDeSerializers,
  Time
} from '@sap-cloud-sdk/odata-v2';
import { batch, changeset } from './BatchRequest';
export declare function apiSalesContractSrv<
  BinaryT = string,
  BooleanT = boolean,
  ByteT = number,
  DecimalT = BigNumber,
  DoubleT = number,
  FloatT = number,
  Int16T = number,
  Int32T = number,
  Int64T = BigNumber,
  GuidT = string,
  SByteT = number,
  SingleT = number,
  StringT = string,
  AnyT = any,
  DateTimeOffsetT = Moment,
  DateTimeT = Moment,
  TimeT = Time
>(
  deSerializers?: Partial<
    DeSerializers<
      BinaryT,
      BooleanT,
      ByteT,
      DecimalT,
      DoubleT,
      FloatT,
      Int16T,
      Int32T,
      Int64T,
      GuidT,
      SByteT,
      SingleT,
      StringT,
      AnyT,
      DateTimeOffsetT,
      DateTimeT,
      TimeT
    >
  >
): ApiSalesContractSrv<
  DeSerializers<
    BinaryT,
    BooleanT,
    ByteT,
    DecimalT,
    DoubleT,
    FloatT,
    Int16T,
    Int32T,
    Int64T,
    GuidT,
    SByteT,
    SingleT,
    StringT,
    AnyT,
    DateTimeOffsetT,
    DateTimeT,
    TimeT
  >
>;
declare class ApiSalesContractSrv<
  DeSerializersT extends DeSerializers = DefaultDeSerializers
> {
  private apis;
  private deSerializers;
  constructor(deSerializers: DeSerializersT);
  private initApi;
  get salesContractApi(): SalesContractApi<DeSerializersT>;
  get salesContractItemApi(): SalesContractItemApi<DeSerializersT>;
  get salesContractItemPartnerApi(): SalesContractItemPartnerApi<DeSerializersT>;
  get salesContractItemPrcgElmntApi(): SalesContractItemPrcgElmntApi<DeSerializersT>;
  get salesContractItemTextApi(): SalesContractItemTextApi<DeSerializersT>;
  get salesContractPartnerApi(): SalesContractPartnerApi<DeSerializersT>;
  get salesContractPrcgElmntApi(): SalesContractPrcgElmntApi<DeSerializersT>;
  get salesContractTextApi(): SalesContractTextApi<DeSerializersT>;
  get operations(): {
    releaseApprovalRequest: (
      parameter: ReleaseApprovalRequestParameters<DeSerializersT>
    ) => import('@sap-cloud-sdk/odata-v2').OperationRequestBuilder<
      DeSerializersT,
      ReleaseApprovalRequestParameters<DeSerializersT>,
      import('./FunctionResult').FunctionResult<DefaultDeSerializers>
    >;
    rejectApprovalRequest: (
      parameter: RejectApprovalRequestParameters<DeSerializersT>
    ) => import('@sap-cloud-sdk/odata-v2').OperationRequestBuilder<
      DeSerializersT,
      RejectApprovalRequestParameters<DeSerializersT>,
      import('./FunctionResult').FunctionResult<DefaultDeSerializers>
    >;
  };
  get batch(): typeof batch;
  get changeset(): typeof changeset;
}
export {};
