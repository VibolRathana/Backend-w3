export const validateQuery = (req, res, next) => {
    const { minCredit, maxCredit } = req.query;
    if ( minCredit && isNaN(parseInt(minCredit))){
        return res.status(400).send("minCredits must be a number");
    }

    if ( maxCredit && isNaN(parseInt(maxCredit))){
        return res.status(400).send("maxCredits must be a number");
    }
    
    if ( minCredit && maxCredit && parseInt(minCredit) > parseInt(maxCredit) ){
        return res.status(400).send("400 Bad Request: minCredits cannot exceed maxCredits");
    }

};