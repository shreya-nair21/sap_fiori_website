sap.ui.define([
    "sap/ui/core/UIComponent",
    "project2/model/models",
    "sap/ui/model/json/JSONModel"
], (UIComponent, models, JSONModel) => {
    "use strict";

    return UIComponent.extend("project2.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // enable routing
            this.getRouter().initialize();

            // Create JSON model for login & signup users
            var oData = {
                login: {
                    username: "",
                    password: ""
                },
                users: [
                    { username: "shreya", password: "123" } // default user
                ]
            };

            var oModel = new JSONModel(oData);
            this.setModel(oModel);
        }
    });
});
