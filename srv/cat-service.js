module.exports = (srv) => {

    srv.on('readInvoiceNumber', async (req) => {

          console.log("Incoming:", req.data.salesOrderID);

        

        const { apiSalesContractSrv } = require('../srv/generated/API_SALES_CONTRACT_SRV');
        const { salesContractItemApi } = apiSalesContractSrv();

        const sdkDest = {
            'url': 'https://sandbox.api.sap.com/s4hanacloud',
            headers: {
                apikey: '3ghBrOX2MPVBRvk5Xt57smpLeMgkAt4A'
            }
        };

        try {

            const result = await salesContractItemApi
                .requestBuilder()
                .getAll()
                .select(
                    salesContractItemApi.schema.SALES_CONTRACT,
                    salesContractItemApi.schema.SALES_CONTRACT_ITEM,
                    salesContractItemApi.schema.MATERIAL,
                    salesContractItemApi.schema.ITEM_NET_WEIGHT,
                    salesContractItemApi.schema.CUSTOMER_PAYMENT_TERMS,
                    salesContractItemApi.schema.ALL_FIELDS,
                    salesContractItemApi.schema.INCOTERMS_CLASSIFICATION
             
                  
                )
             
           
                .execute(sdkDest);

            console.log('S/4 result', result);

            return result.map(item => ({
                SalesContract:item.salesContract,
                salesContractItem:item.salesContractItem,
                salesContractSignedDate:item.salesContractSignedDate,
                material:item.material,
                itemNetWeight:item.itemNetWeight,
                customerPaymentTerms:item.customerPaymentTerms,
                allFields:item.allFields,
                incotermsClassification:item.incotermsClassification

                
            }))


        } catch (err) {
            console.error('S/4 Error:', err.rootCause?.response?.data);
            req.reject(500, 'Failed to fetch sales contract order');
        }

    });
};