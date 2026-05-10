export default async function handler(req, res) {

    if (req.method !== "POST") {
        return res.status(405).json({
            success: false,
            message: "Method not allowed"
        });
    }

    try {

        const { phone, amount } = req.body;

        console.log("Received:", phone, amount);

        const response = await fetch(
            ""https://api.lipana.dev/v1/mpesa/stkpush"",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Authorization":
                        `Bearer ${process.env.LIPANA_SECRET_KEY}`
                },

                body: JSON.stringify({
                    phone: phone,
                    amount: amount,
                    account_reference: "Deposit",
                    transaction_desc: "Wallet Funding",
                    callback_url:
                        "https://YOURDOMAIN.vercel.app/api/callback"
                })
            }
        );

        const text = await response.text();

        console.log("Lipana Response:", text);

        return res.status(200).json({
            success: true,
            message: text
        });

    } catch (error) {

        console.log("ERROR:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}
