const { executeHttpRequest } = require('@sap-cloud-sdk/http-client');

class SalesOrderService {

    static async getSalesOrder(salesOrderNo) {

        try {

            /*         const response = await executeHttpRequest(
                        { destinationName: 'D4X_HTTP' },
                        {
                            method: 'GET',
                            url: `/sap/opu/odata/sap/API_SALES_ORDER_SRV/A_SalesOrder('${salesOrderNo}')?$format=json`
                        }
                    );
         */

            const { executeHttpRequest } = require('@sap-cloud-sdk/http-client');

            const response = await executeHttpRequest(
                { destinationName: 'D4X_HTTP' },
                {
                    method: 'GET',
                    url: '/sap/opu/odata/sap/API_SALES_ORDER_SRV/$metadata'
                }
            );

            console.log(response.data);
            return {
                success: true,
                salesOrder: response.data
            };

        } catch (err) {

            return {
                success: false,
                response: err.message
            };
        }
    }
}

module.exports = SalesOrderService;