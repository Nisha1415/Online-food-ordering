app.service('RestaurantService', function($http) {
    this.getRestaurants = function() {
        return $http.get('data/restaurants.json');
    };

    this.getRestaurantById = function(id) {
        return $http.get('data/restaurants.json').then(function(res) {
            return res.data.find(r => r.id == id);
        });
    };
});


app.service('CartService', function() {
    var cart = [];

    this.getCart = function() { return cart; };
    this.addToCart = function(item) { cart.push(item); };
    this.removeFromCart = function(index) { cart.splice(index, 1); };
    this.clearCart = function() { cart = []; };
    this.getTotal = function() { return cart.reduce((sum, item) => sum + item.price, 0); };
});
