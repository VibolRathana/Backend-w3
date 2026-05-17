import express from 'express';
const app = express();

app.get('/shop', (req, res) => {
    const itemName = req.query.item;
    const itemPrice = req.query.price;

    res.json({
        product: itemName,
        price: itemPrice
    })
});

app.listen(3000);