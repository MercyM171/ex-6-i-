$(document).ready(function () {
  // Calculate GST whenever input or dropdown changes
  $("#amount, #gst").on("input change", function () {
    let amount = parseFloat($("#amount").val());
    let gstPercent = parseFloat($("#gst").val());

    if (!isNaN(amount) && !isNaN(gstPercent)) {
      let gstAmount = (amount * gstPercent) / 100;
      let total = amount + gstAmount;

      $("#actual").text(amount.toFixed(2));
      $("#gstAmount").text(gstAmount.toFixed(2));
      $("#total").text(total.toFixed(2));
    }
  });

  // Reset all fields
  $("#reset").click(function () {
    $("#amount").val("");
    $("#gst").val("");
    $("#actual").text("0.00");
    $("#gstAmount").text("0.00");
    $("#total").text("0.00");
  });
});
