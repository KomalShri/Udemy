class APIUtils{

    constructor(apiContext,loginPayload){
        this.apiContext = apiContext;
        this.loginPayload = loginPayload;
    }

    async getToken(){
        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data:this.loginPayload
        });
        const JsonResponse = await loginResponse.json();
        const token = JsonResponse.token;
        console.log(token);
        return token;
    }

    async createOrder(orderPayload){
        let response = {}; // create javascript obejt to add requried properties of token and orderid
        response.token = await this.getToken();
        const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
                {
                    data: orderPayload,
                    headers : {
                        'Authorization': response.token,
                        'Content-Type': "application/json"
                    }
        
                });
                const OrderResponseJson = await orderResponse.json();
                const orderid = OrderResponseJson.orders[0];
                response.orderid  = orderid;
                return response;
    }
}
module.exports ={APIUtils};