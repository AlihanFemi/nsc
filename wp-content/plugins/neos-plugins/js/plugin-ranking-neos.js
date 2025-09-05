jQuery(function ($) {
    String.prototype.stripSlashes = function(){
        return this.replace(/\\(.)/mg, "$1");
    }


    /*****************************
     * ***********************
     * ********************
     * *******************
     * ******************
     * NEOS RANKING MANAGEMENT
     * ***************
     * *************
     * *******************
     */

    function updateRanking(){
        $(document).on('click','.updateRanking#updateRanking',function (e) {
            e.preventDefault();
            var form_data = new FormData();
            form_data.append('formData', $("#formrankteam").serialize());
            console.log($("#formrankteam").serialize());
            form_data.append('action', 'UpdateRanking');
            var files = [];
            $('input[name="team_photo[]"]').each(function (key, value) {
                form_data.append(key,$('input[name="team_photo[]"]')[key].files[0]);
            });
            var success =true;
            if (success) {
                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data:form_data,
                    contentType: false,
                    processData: false,
                }).done(function (response) {
                    if (response.success){
                        location.reload(true);
                    }else {
                        console.log(response);
                    }
                    return false;
                }).fail(function () {
                    return false;
                });
            }
        });
    }

    //check duplicates values in array
    function hasDuplicates(array) {
        return (new Set(array)).size !== array.length;
    }

    function checkValueSelectRanking(){
        $('.selectRankingTeam').on('change', function (e) {
            e.preventDefault();
            var element = $(this);
            var value = element.val();
            var exist = false;
            $('.selectRankingTeam').not(element).each(function () {
                if ($(this).val() == value){
                    exist = true;
                }
            });
            if (exist){
                $('.error-rank-teams').empty();
                $('.error-rank-teams').removeClass('d-none');
                $('.error-rank-teams').text('You can\'t set multiple teams at the same rank.');
                $('.updateRanking#updateRanking').addClass('disabled');
            }else{
                $('.error-rank-teams').empty();
                $('.error-rank-teams').addClass('d-none');
                $('.updateRanking#updateRanking').removeClass('disabled');
            }
        })

        values = [];
        $('.selectRankingTeam').each(function () {
            values.push($(this).val());
        });
        if (hasDuplicates(values)){
            $('.error-rank-teams').empty();
            $('.error-rank-teams').removeClass('d-none');
            $('.error-rank-teams').text('You can\'t set multiple teams at the same rank.');
            $('.updateRanking#updateRanking').addClass('disabled');
        } else{
            $('.error-rank-teams').empty();
            $('.error-rank-teams').addClass('d-none');
            $('.updateRanking#updateRanking').removeClass('disabled');
        }

    }


    $(document).ready(function(){
        updateRanking();
        checkValueSelectRanking();
    });
});
