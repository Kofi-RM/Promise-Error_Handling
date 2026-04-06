import apiSimulator from "./apiSimulator.js";
import { NetworkError, DataError } from "./error.js"
// apiSimulator.fetchSalesReport().then((sales) => console.log(sales))
// .catch((e) => console.error("Error"))

apiSimulator.fetchProductCatalog()
    .then((catalog) => {
        if(catalog[0]) {
        console.log(catalog)
        return apiSimulator.fetchProductReviews(catalog[0].id)
        }
    })
    .then((review) => {
        console.log(review)
        return apiSimulator.fetchSalesReport()
}).then((report) => console.log(report))
    .catch((e) => console.error(`Error:${e.message}`))
    .finally(() => console.log("All API calls attempted"));
