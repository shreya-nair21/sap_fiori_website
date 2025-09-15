sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox"
], function (Controller, MessageBox) {
    "use strict";

    return Controller.extend("project2.controller.Login", {
        onInit() {},

        onLoginPress: function () {
            var oView = this.getView();
            var sUsername = oView.byId("usernameInput").getValue();
            var sPassword = oView.byId("passwordInput").getValue();

            var oModel = this.getOwnerComponent().getModel();
            var aUsers = oModel.getProperty("/users");

            var oUser = aUsers.find(u => u.username === sUsername && u.password === sPassword);

            if (oUser) {
                MessageBox.success("Login successful!", {
                    onClose: function () {
                        this.getOwnerComponent().getRouter().navTo("home");
                    }.bind(this)
                });
            } else {
                MessageBox.error("User not registered or incorrect credentials!");
            }
        },

        onSignupPress: function () {
            this.getOwnerComponent().getRouter().navTo("signup");
        }
    });
});
