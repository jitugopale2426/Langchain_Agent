import { handleHealthQuery } from "../agent/healthAgent.js";

export const chatController = async (req,res)=>{
    const {message} = req.body;

    if(!message){
        return res.status(400).json({message:"message is required"})
    }

    const answer = await handleHealthQuery(message);

    return res.status(200).json({
        reply:answer
    })
}