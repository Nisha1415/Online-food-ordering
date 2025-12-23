app.controller('HomeController', function($scope, RestaurantService) {
    RestaurantService.getRestaurants().then(function(response) {
        $scope.restaurants = response.data;
    });
});

app.controller('MenuController', function($scope, $routeParams, RestaurantService, CartService) {
    var id = $routeParams.id;
    
    RestaurantService.getRestaurantById(id).then(function(res) {
        $scope.restaurant = res;
    });

    $scope.addToCart = function(item) {
        CartService.addToCart(item);
        alert(item.name + " added to cart!");
    };
});


app.controller('CartController', function($scope, CartService) {
    $scope.cart = CartService.getCart();
    $scope.remove = CartService.removeFromCart;
    $scope.total = CartService.getTotal;

    $scope.checkout = function() {
        alert("Order placed successfully! Total: $" + $scope.total());
        CartService.clearCart();
    };
});

app.controller('AdminController', function($scope, RestaurantService) {
    RestaurantService.getRestaurants().then(function(response) {
        $scope.restaurants = response.data;
    });

    // Simple admin add/edit/delete logic (can be expanded with forms)
    $scope.deleteRestaurant = function(index) {
        $scope.restaurants.splice(index, 1);
    };
});
