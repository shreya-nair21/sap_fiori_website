sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("fioriwebsite.project2.controller.Sales", {
        
        onInit: function () {
            // Initialization logic if needed
        },

        onBackPress: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("home"); // 'home' must match the route name in manifest.json
        }
    });
});
