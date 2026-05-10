export default async function handler(req, res){

    console.log("M-Pesa Callback:", req.body);

    // Save transaction
    // Update balance
    // Store in database

    return res.status(200).json({
        message:"Callback received"
    });

}