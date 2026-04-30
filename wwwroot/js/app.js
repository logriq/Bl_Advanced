window.showAlert = function (message) {
    alert("JS says: " + message);
}

window.callDotNet = function (dotNetHelper) {
    dotNetHelper.invokeMethodAsync('ReceiveFromJS', 'Hello from JavaScript');
}