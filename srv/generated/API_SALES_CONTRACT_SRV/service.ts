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
  releaseApprovalRequest,
  rejectApprovalRequest,
  ReleaseApprovalRequestParameters,
  RejectApprovalRequestParameters
} from './operations';
import { BigNumber } from 'bignumber.js';
import { Moment } from 'moment';
import {
  defaultDeSerializers,
  DeSerializers,
  DefaultDeSerializers,
  mergeDefaultDeSerializersWith,
  Time
} from '@sap-cloud-sdk/odata-v2';
import { batch, changeset } from './BatchRequest';

export function apiSalesContractSrv<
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
  deSerializers: Partial<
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
  > = defaultDeSerializers as any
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
> {
  return new ApiSalesContractSrv(mergeDefaultDeSerializersWith(deSerializers));
}
class ApiSalesContractSrv<
  DeSerializersT extends DeSerializers = DefaultDeSerializers
> {
  private apis: Record<string, any> = {};
  private deSerializers: DeSerializersT;

  constructor(deSerializers: DeSerializersT) {
    this.deSerializers = deSerializers;
  }

  private initApi(key: string, entityApi: any): any {
    if (!this.apis[key]) {
      this.apis[key] = entityApi._privateFactory(this.deSerializers);
    }
    return this.apis[key];
  }

  get salesContractApi(): SalesContractApi<DeSerializersT> {
    const api = this.initApi('salesContractApi', SalesContractApi);
    const linkedApis = [
      this.initApi('salesContractItemApi', SalesContractItemApi),
      this.initApi('salesContractPartnerApi', SalesContractPartnerApi),
      this.initApi('salesContractPrcgElmntApi', SalesContractPrcgElmntApi),
      this.initApi('salesContractTextApi', SalesContractTextApi)
    ];
    api._addNavigationProperties(linkedApis);
    return api;
  }

  get salesContractItemApi(): SalesContractItemApi<DeSerializersT> {
    const api = this.initApi('salesContractItemApi', SalesContractItemApi);
    const linkedApis = [
      this.initApi('salesContractItemPartnerApi', SalesContractItemPartnerApi),
      this.initApi(
        'salesContractItemPrcgElmntApi',
        SalesContractItemPrcgElmntApi
      ),
      this.initApi('salesContractApi', SalesContractApi),
      this.initApi('salesContractItemTextApi', SalesContractItemTextApi)
    ];
    api._addNavigationProperties(linkedApis);
    return api;
  }

  get salesContractItemPartnerApi(): SalesContractItemPartnerApi<DeSerializersT> {
    const api = this.initApi(
      'salesContractItemPartnerApi',
      SalesContractItemPartnerApi
    );
    const linkedApis = [
      this.initApi('salesContractApi', SalesContractApi),
      this.initApi('salesContractItemApi', SalesContractItemApi)
    ];
    api._addNavigationProperties(linkedApis);
    return api;
  }

  get salesContractItemPrcgElmntApi(): SalesContractItemPrcgElmntApi<DeSerializersT> {
    const api = this.initApi(
      'salesContractItemPrcgElmntApi',
      SalesContractItemPrcgElmntApi
    );
    const linkedApis = [
      this.initApi('salesContractApi', SalesContractApi),
      this.initApi('salesContractItemApi', SalesContractItemApi)
    ];
    api._addNavigationProperties(linkedApis);
    return api;
  }

  get salesContractItemTextApi(): SalesContractItemTextApi<DeSerializersT> {
    const api = this.initApi(
      'salesContractItemTextApi',
      SalesContractItemTextApi
    );
    const linkedApis = [
      this.initApi('salesContractApi', SalesContractApi),
      this.initApi('salesContractItemApi', SalesContractItemApi)
    ];
    api._addNavigationProperties(linkedApis);
    return api;
  }

  get salesContractPartnerApi(): SalesContractPartnerApi<DeSerializersT> {
    const api = this.initApi(
      'salesContractPartnerApi',
      SalesContractPartnerApi
    );
    const linkedApis = [this.initApi('salesContractApi', SalesContractApi)];
    api._addNavigationProperties(linkedApis);
    return api;
  }

  get salesContractPrcgElmntApi(): SalesContractPrcgElmntApi<DeSerializersT> {
    const api = this.initApi(
      'salesContractPrcgElmntApi',
      SalesContractPrcgElmntApi
    );
    const linkedApis = [this.initApi('salesContractApi', SalesContractApi)];
    api._addNavigationProperties(linkedApis);
    return api;
  }

  get salesContractTextApi(): SalesContractTextApi<DeSerializersT> {
    const api = this.initApi('salesContractTextApi', SalesContractTextApi);
    const linkedApis = [this.initApi('salesContractApi', SalesContractApi)];
    api._addNavigationProperties(linkedApis);
    return api;
  }

  get operations() {
    return {
      releaseApprovalRequest: (
        parameter: ReleaseApprovalRequestParameters<DeSerializersT>
      ) => releaseApprovalRequest(parameter, this.deSerializers),
      rejectApprovalRequest: (
        parameter: RejectApprovalRequestParameters<DeSerializersT>
      ) => rejectApprovalRequest(parameter, this.deSerializers)
    };
  }

  get batch(): typeof batch {
    return batch;
  }

  get changeset(): typeof changeset {
    return changeset;
  }
}
