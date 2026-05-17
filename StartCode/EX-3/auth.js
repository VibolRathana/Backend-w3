export const auth = (req, res, next) => {
    const { token } = req.query;
    if (token === "xyz123"){
        next();
    }
    else {
        res.status(401).send("401 Unauthorized: Invalid token");
    }
};