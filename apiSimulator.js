import { NetworkError } from "./error.js";
function fetchProductCatalog() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.8) {
                resolve([
                    { id: 1, name: "Laptop", price: 1200 },
                    { id: 2, name: "Headphones", price: 200 },
                ]);
            }
            else {
                reject(new NetworkError("Failed to fetch product catalog"));
            }
        }, 1000);
    });
}
function fetchProductReviews(productId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < .9) {
                resolve([
                    { id: productId, review: "Great Product! Worked like a charm!" },
                    { id: productId, review: "It's alright. Got the job done but durability is suspect." },
                    { id: 0, review: "Not worth the price. Broke after a week of use." },
                    { id: 2, review: "Excellent value for money. Highly recommend!" },
                    { id: 1, review: "Decent product but customer service was unhelpful." },
                    { id: 4, review: "Amazing performance and sleek design. Love it!" },
                    { id: 3, review: "Mediocre quality. Expected better for the price." },
                    { id: 3, review: "Fantastic! Exceeded my expectations in every way." },
                    { id: 5, review: "Not bad, but there are better options available." },
                    { id: 2, review: "Terrible experience. Would not recommend to anyone." }
                ]);
            }
            else {
                reject(new NetworkError(`Failed to fetch reviews for product ID ${productId}`));
            }
        }, 1500);
    });
}
function fetchSalesReport() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() > Math.random()) {
                resolve({ totalSales: 150000, unitsSold: 50000, averagePrice: 3 });
            }
            else {
                reject(new NetworkError("Failed to fetch sales report"));
            }
        }, 1000);
    });
}
const apiSimulator = {
    fetchProductCatalog,
    fetchProductReviews,
    fetchSalesReport
};
export default apiSimulator;
