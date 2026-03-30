sap.ui.define([
    "sap/ui/core/mvc/Controller"
],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller) {
        "use strict";

        return  Controller.extend("com.cpi.docudata.workflowuimodule.controller.MyTaskUI", {

            formatter: {



                confidenceState: function (fConfidence) {
                    if (fConfidence >= 0.66) {
                        return "Success";
                    } else if (fConfidence >= 0.33) {
                        return "Warning";
                    } else {
                        return "Error";
                    }
                },
                confidenceText: function (fConfidence) {
                    if (fConfidence >= 0.66) {
                        return "High Confidence";
                    } else if (fConfidence >= 0.33) {
                        return "Medium Confidence";
                    } else {
                        return "Low Confidence - Please Verify";
                    }
                }
            },

            onAfterRendering: async function () {
                console.log(window.location);
                console.log(window.location);
                if (window?.location?.hash.includes("TaskCollection")) {
                    setTimeout(() => {
                        var oContextData = this.getOwnerComponent().getModel("context").getData();
                        this._oID = oContextData.lineItems;
                        console.log("Complaint", this._oID);
                    }, 3000);
                }
            },

            onInit: function () {
                var oTaskModel = this.getOwnerComponent().getModel("context");

                oTaskModel.dataLoaded().then(function () {

                    console.log("Line Items Loaded:", oTaskModel.getProperty("/lineItems"));
                });
            },

            onInputChange: function (oEvent) {
                var oInput = oEvent.getSource();
                var sValue = oEvent.getParameter("newValue");

                if (!sValue || sValue.trim() === "") {
                    oInput.setValueState("Error");
                    oInput.setValueStateText("This field cannot be empty");
                } else {
                    oInput.setValueState("Information");
                    oInput.setValueStateText("Manual Entry");
                }
            }
        });
    });
