jQuery(function ($) {
    String.prototype.stripSlashes = function(){
        return this.replace(/\\(.)/mg, "$1");
    }

    /********************
     * **************
     * **************
     * NEOS PRIZES MANAGEMENT
     * *****************
     * ******************
     * ****************
     */


    //function to create a prize
    function createPrize(){
        $(document).on('click','.createPrize#createPrizeBtn',function (e) {
            e.preventDefault();
            var logoPartnersId = $('.createPrize#logoPartnersPrize').val();
            var titlePrize = $('.createPrize#titlePrize').val();
            var descriptionPrize = $('.createPrize#descriptionPrize').val();
            if (logoPartnersId > 0 && $.trim(titlePrize)!= "" && $.trim(descriptionPrize) != "") {
                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data:{
                        logoPartnersId: logoPartnersId,
                        titlePrize: titlePrize,
                        descriptionPrize: descriptionPrize,
                        action: 'CreatePrice'
                    },
                }).done(function (response) {
                    if (response.success){
                        location.reload(true);
                    } else {
                        console.log(response);
                    }
                    return false;
                }).fail(function () {
                    return false;
                });
            }
        });
    }


    //function to update a prize
    function updatePrize(){
        $(document).on('click','.updatePrize#updatePrizeBtn',function (e) {
            e.preventDefault();
            var prizeId = $(this).attr('data-id');
            var logoPartnersId = $('.updatePrize#logoPartnersPrize').filter('[data-id='+ prizeId +']').val();
            var titlePrize = $('.updatePrize#titlePrize').filter('[data-id='+ prizeId +']').val();
            var descriptionPrize = $('.updatePrize#descriptionPrize').filter('[data-id='+ prizeId +']').val();
            if (prizeId > 0 && logoPartnersId > 0 && $.trim(titlePrize)!= "" && $.trim(descriptionPrize) != "") {
                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data:{
                        prizeId: prizeId,
                        logoPartnersId: logoPartnersId,
                        titlePrize: titlePrize,
                        descriptionPrize: descriptionPrize,
                        action: 'UpdatePrice'
                    },
                }).done(function (response) {
                    if (response.success){
                        location.reload(true);
                    } else {
                        console.log(response);
                    }
                    return false;
                }).fail(function () {
                    return false;
                });
            }
        });
    }

    //function to delete a prize
    function deletePrize(){
        $(document).on('click','.updatePrize#deletePrizeBtn',function (e) {
            e.preventDefault();
            var prizeId = $(this).attr('data-id');
            if (prizeId > 0) {
                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data:{
                        prizeId: prizeId,
                        action: 'DeletePrice'
                    },
                }).done(function (response) {
                    if (response.success){
                        location.reload(true);
                    } else {
                        console.log(response);
                    }
                    return false;
                }).fail(function () {
                    return false;
                });
            }
        });
    }


    $(document).ready(function(){
        createPrize();
        updatePrize();
        deletePrize();
    });
});
