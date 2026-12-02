import { renderOrderSummary} from './checkout/orderSummary.js';
import { renderPaymentSummary } from './checkout/paymentSummary.js';
// import '../data/cart-class.js';
// import '../data/backend-practise.js';
import {loadProducts, loadProductsFetch} from '../data/products.js';
import { loadCart } from '../data/cart.js';

async function loadpage(){
    await loadProductsFetch();

    await new Promise((resolve)=>{
        loadCart(()=>{
    });
});
    renderOrderSummary();
    renderPaymentSummary(); 
}
loadpage();
    
Promise.all([
    loadProductsFetch(),

    new Promise((resolve)=>{
        loadCart(()=>{
        });
    })
]).then((paramter)=>{
    console.log(paramter);
    renderOrderSummary();
    renderPaymentSummary(); 
});


/*
new Promise((resolve)=>{
    loadProducts(()=>{
        resolve();
    });
}).then(()=>{
    return new Promise((resolve)=>{
        loadCart(()=>{
            resolve();
        });
    });
}).then(()=>{
    renderOrderSummary();
    renderPaymentSummary(); 
});
*/


/*
loadProducts(()=>{
    loadCart(()=>{
        renderOrderSummary();
        renderPaymentSummary(); 
    });
});
*/
