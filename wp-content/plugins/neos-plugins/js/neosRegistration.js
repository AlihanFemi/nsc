jQuery(function($){
$('.delete').on('click', function(){
    var id = $(this).data('id');
    $('#exampleModal').find('.btn-danger').attr('data-id',id);
});

$('#deleteRegistration').on('click', function(){
    var teamId = $(this).attr('data-id');
    $.ajax({
        url: ajaxurl,
        method: "POST",
        data:{
            teamId: teamId,
            action: 'deleteRegistration'
        },
    }).done(function (response) {
        $('tr[data-id="' + response + '"]').addClass('d-none');
        $('#exampleModal').modal('hide');
    }).fail(function () {
        return false;
    });
});

$('#export').on('click', function(){
    $.ajax({
        url: ajaxurl,
        method: "POST",
        data:{
            action: 'exportRegistration'
        },
    }).done(function (response) {
        var downloadLink = document.createElement("a");
        var fileData = ['\ufeff'+response];

        var blobObject = new Blob(fileData,{
            type: "text/csv;charset=utf-8;"
        });

        var url = URL.createObjectURL(blobObject);
        downloadLink.href = url;
        downloadLink.download = "products.csv";

        /*
         * Actually download CSV
         */
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
    }).fail(function () {
        return false;
    });
})
});