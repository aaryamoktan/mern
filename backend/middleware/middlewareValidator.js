const validate = (schema)=>async(req,res,next)=>
    {
        try{
            const parseBody = await schema.parseAsync(req.body)
            req.body=parseBody;
            next();
        }
        catch(err)
        {
            
            next(err)

        }
    }
module.exports = validate