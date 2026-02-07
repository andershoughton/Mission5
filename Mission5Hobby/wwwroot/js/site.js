// Wait for the document to be fully loaded
$(document).ready(function () {

    // When the Calculate button is clicked
    $("#btnCalculate").click(function () {
        // 1. Get the values from the input boxes
        var hoursInput = $("#hours").val();
        var rateInput = $("#rate").val();

        // Clear any previous error messages and the total
        $("#hours-error").text("");
        $("#total").val("");
        $("#hours").removeClass("is-invalid");

        // 2. Validation: Check if the hours input is a valid positive number
        // We check if it's empty, not a number, or less than or equal to zero
        if (hoursInput === "" || isNaN(hoursInput) || parseFloat(hoursInput) <= 0) {
            // Show an error message
            $("#hours-error").text("Please enter a valid, positive number of hours.");
            // Add a red border to the input box to indicate an error
            $("#hours").addClass("is-invalid");
        } else {
            // 3. If valid, perform the calculation
            var hours = parseFloat(hoursInput);
            var rate = parseFloat(rateInput);
            var total = hours * rate;

            // 4. Display the result, formatted to 2 decimal places (e.g., 100.00)
            $("#total").val(total.toFixed(2));
        }
    });
});
