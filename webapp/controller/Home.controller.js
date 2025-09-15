sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("fioriwebsite.project2.controller.Home", {
        
        onInit: function () {
            // Any initialization logic can go here
        },

        onSalesPress: function () {
            MessageToast.show("Navigating to Sales");
             var oRouter = this.getOwnerComponent().getRouter();
             oRouter.navTo("Sales");
        },

        onInventoryPress: function () {
            MessageToast.show("Navigating to Inventory");
            // Add navigation logic here
        },

        onReportsPress: function () {
            MessageToast.show("Navigating to Reports");
            // Add navigation logic here
        },

        onSettingsPress: function () {
            MessageToast.show("Navigating to Settings");
            // Add navigation logic here
        }
    });
});
