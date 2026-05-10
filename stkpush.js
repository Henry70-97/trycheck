export default async function handler(req, res) {

    if(req.method !== "POST"){
        return res.status(405).json({
            message:"Method not allowed"
        });
    }

    try{

        const { phone, amount } = req.body;

        const response = await fetch(
            "https://lipana.dev/api/request/stk",
            {
                method:"POST",

                headers:{
                    "Content-Type":"application/json",

                    // Lipana publishable/secret key
                    "Authorization":
                        `Bearer ${process.env.LIPANA_SECRET_KEY}`
                },

                body:JSON.stringify({

                    phone: phone,

                    amount: amount,

                    account_reference:"Deposit",

                    transaction_desc:"Wallet Funding",

                    callback_url:
                        "https://yourdomain.vercel.app/api/callback"

                })
            }
        );

        const data = await response.json();

        return res.status(200).json({
            success:true,
            message:"STK Push Sent",
            data:data
        });

    }catch(error){

        return res.status(500).json({
            success:false,
            message:error.message
        });

    }

}