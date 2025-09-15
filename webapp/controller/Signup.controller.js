sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox"
], function (Controller, MessageBox) {
    "use strict";

    return Controller.extend("project2.controller.Signup", {
        onInit() {},

        onRegisterPress: function () {
            var oView = this.getView();
            var sUsername = oView.byId("signupUsernameInput").getValue();
            var sPassword = oView.byId("signupPasswordInput").getValue();

            if (!sUsername || !sPassword) {
                MessageBox.warning("Please enter all required fields!");
                return;
            }

            var oModel = this.getOwnerComponent().getModel();
            var aUsers = oModel.getProperty("/users");

            if (aUsers.some(u => u.username === sUsername)) {
                MessageBox.error("Username already exists!");
                return;
            }

            aUsers.push({ username: sUsername, password: sPassword });
            oModel.setProperty("/users", aUsers);

            MessageBox.success("Registration successful!", {
                onClose: function () {
                    this.getOwnerComponent().getRouter().navTo("login");
                }.bind(this)
            });
        },

        onBackPress: function () {
            this.getOwnerComponent().getRouter().navTo("login");
        }
    });
});
