jQuery(function ($) {
    String.prototype.stripSlashes = function(){
        return this.replace(/\\(.)/mg, "$1");
    }

    /********************
     * **************
     * **************
     * NEOS TEAMS MANAGEMENT
     * *****************
     * ******************
     * ****************
     */


    //function to create a team
    function createTeam() {
        $(document).on('click','.createTeam#createTeamBtn',function (e) {
            e.preventDefault();
            $('.successCreateTeam').empty();
            $('.successCreateTeam').addClass('d-none');
            $('.errorsCreateTeam').empty();
            $('.errorsCreateTeam').addClass('d-none');
            var teamName = $('.createTeam#createTeamName').val();
            var teamLeaderId = $('.createTeam#selectTeamLeader').val();
            var teamChallengeId = $('.createTeam#selectTeamChallenge').val();
            var errors = "";
            var isTrue = true;
            if (teamName == '' || typeof (teamName) == 'undefined') {
                errors += "The team name can't be empty.";
                errors += "<br>";
                isTrue = false;
            }
            if (teamLeaderId < 1 || typeof (teamLeaderId) == 'undefined') {
                errors += "The team leader can't be empty.";
                errors += "<br>";
                isTrue = false;
            }
            if (teamChallengeId < 1 || typeof (teamChallengeId) == 'undefined') {
                errors += "The team challenge can't be empty.";
                isTrue = false;
            }

            if(isTrue){
                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data:{
                        teamName: teamName,
                        teamLeaderId: teamLeaderId,
                        teamChallengeId: teamChallengeId,
                        action: 'createTeam'
                    },
                }).done(function (response) {
                    if (response.success){
                        $('.createTeam#createTeamName').val('');
                        $('.successCreateTeam').removeClass('d-none');
                        $('.successCreateTeam').append('Team created.');
                        $('.createTeam#selectTeamLeader option[value="'+ response.teamMember.id +'"]').remove();
                        if ($('.createTeam#selectTeamLeader option').length == 0) {
                            $('.createTeam#selectTeamLeader').replaceWith('<p class="text-danger">No individual member available.</p>');
                        }
                        var option = '<option value="' + response.team.id + '">';
                        option += response.team.Name + ' : ';
                        option += response.teamMember.Name + ' ' + response.teamMember.Surname;
                        $('.teamManagement#selectTeam').append(option);
                    } else {
                        console.log(response);
                    }
                    return false;
                }).fail(function () {
                    return false;
                });
            }else{
                $('.errorsCreateTeam').removeClass('d-none');
                $('.errorsCreateTeam').append(errors);
            }
        });
    }

    //function to create a prize
    function createCoachTeam(){
        $(document).on('click','.coachTeams#coachTeamsBtn',function (e) {
            e.preventDefault();
            var coachid = $('.coachTeams#selectCoach').val();
            var teamid = $(this).attr('data-id');
            if (coachid > 0 && teamid > 0) {
                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data:{
                        coachid: coachid,
                        teamid: teamid,
                        action: 'CreateCoachTeam'
                    },
                }).done(function (response) {
                    if (response.success){
                        // location.reload(true);
                        $('#tbodyListAssociationsTeamCoach').empty();
                        var table ="";
                        console.log(response.coachTeams);
                        response.coachTeams.forEach((coach, index) => {

                            if (coach && typeof (coach) !== 'undefined') {
                                table += "<tr>";
                                table += "<td>";
                                table += "<select class=\"coachTeamsUpdate\" required id=\"selectCoach\" name=\"selectCoach\">";
                                response.juries.forEach((jury, index) => {
                                    if (jury && typeof (jury) !== 'undefined') {
                                        console.log(jury.user_id + ' ' + coach.coachid);
                                        if (jury.user_id == coach.coachid){
                                            table += "<option selected value="+ jury.user_id +">" + jury.user_data['name_to_display'][0] + "</option>";
                                        }else{
                                            table += "<option value="+ jury.user_id +">" + jury.user_data['name_to_display'][0] + "</option>";
                                        }
                                    }
                                });
                                table += "</select>";
                                table += "</td>";
                                if (response.teamParam && typeof (response.teamParam) !== 'undefined') {
                                    table += "<td>";
                                    table += response.teamParam.Name;
                                    table += "</td>";
                                    table += "<td>";
                                    table += coach.date;
                                    table += "</td>";
                                    table += "<td>";
                                    table += coach.update_date;
                                    table += "</td>";
                                }
                                table += "<td id='errorUpdateCoachTeamTD'>";
                                table += "<button class='btn background-tech-color coachTeamsUpdate' data-id='"+ coach.id +"' data-teamid='"+ teamid +"' id='coachTeamsUpdateBtn'>Update</button>";
                                table += "</td>";
                                table += "<td>";
                                table += "<button class='btn background-tech-color coachTeamsUpdate' data-id='"+ coach.id +"' data-teamid='"+ teamid +"' id='coachTeamsDeleteBtn'>Delete</button>";
                                table += "</td>";
                                table += "</tr>";
                            }
                        });
                        $('#tbodyListAssociationsTeamCoach').append(table);
                        $(".coachTeams#selectCoach option[value='"+ coachid +"']").remove();
                    }else if(response == "exist"){
                        $('#coachTeamsError').text("This coach is already assigned  to this team.");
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
    function updateCoachTeam(){
        $(document).on('click','.coachTeamsUpdate#coachTeamsUpdateBtn',function (e) {
            e.preventDefault();
            var coachteamid = $(this).attr('data-id');
            var coachid = $('.coachTeamsUpdate#selectCoach').val();
            var teamid = $(this).attr('data-teamid');
            if (coachteamid > 0 && coachid > 0 && teamid > 0) {
                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data:{
                        coachteamid: coachteamid,
                        coachid: coachid,
                        teamid: teamid,
                        action: 'UpdateCoachTeam'
                    },
                }).done(function (response) {
                    if (response.success){
                        // location.reload(true);
                        $('#tbodyListAssociationsTeamCoach').empty();
                        var table ="";
                        // console.log(response.coachTeams);
                        response.coachTeams.forEach((coach, index) => {

                            if (coach && typeof (coach) !== 'undefined') {
                                table += "<tr>";
                                table += "<td>";
                                table += "<select class=\"coachTeamsUpdate\" required id=\"selectCoach\" name=\"selectCoach\">";
                                response.juries.forEach((jury, index) => {
                                    if (jury && typeof (jury) !== 'undefined') {
                                        // console.log(jury.user_id + ' ' + coach.coachid);
                                        if (jury.user_id == coach.coachid){
                                            table += "<option selected value="+ jury.user_id +">" + jury.user_data['name_to_display'][0] + "</option>";
                                        }else{
                                            table += "<option value="+ jury.user_id +">" + jury.user_data['name_to_display'][0] + "</option>";
                                        }
                                    }
                                });
                                table += "</select>";
                                table += "</td>";
                                if (response.teamParam && typeof (response.teamParam) !== 'undefined') {
                                    table += "<td>";
                                    table += response.teamParam.Name;
                                    table += "</td>";
                                    table += "<td>";
                                    table += coach.date;
                                    table += "</td>";
                                    table += "<td>";
                                    table += coach.update_date;
                                    table += "</td>";
                                }
                                table += "<td id='errorUpdateCoachTeamTD'>";
                                table += "<button class='btn background-tech-color coachTeamsUpdate' data-id='"+ coach.id +"' data-teamid='"+ teamid +"' id='coachTeamsUpdateBtn'>Update</button>";
                                table += "</td>";
                                table += "<td>";
                                table += "<button class='btn background-tech-color coachTeamsUpdate' data-id='"+ coach.id +"' data-teamid='"+ teamid +"' id='coachTeamsDeleteBtn'>Delete</button>";
                                table += "</td>";
                                table += "</tr>";
                            }
                        });
                        $('#tbodyListAssociationsTeamCoach').append(table);
                    }else if(response == "exist"){
                        $('#errorUpdateCoachTeamTD').append("<p class='error coachTeams' id='coachTeamsErrorUpdate'>This coach is already assigned  to this team.</p>");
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
    function deleteCoachTeam(){
        $(document).on('click','.coachTeamsUpdate#coachTeamsDeleteBtn',function (e) {
            e.preventDefault();
            var coachteamid = $(this).attr('data-id');
            var teamid = $(this).attr('data-teamid');
            if (coachteamid > 0 && teamid > 0) {
                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data:{
                        coachteamid: coachteamid,
                        teamid: teamid,
                        action: 'DeleteCoachTeam'
                    },
                }).done(function (response) {
                    if (response.success){
                        // location.reload(true);
                        $('#tbodyListAssociationsTeamCoach').empty();
                        var table ="";
                        response.coachTeams.forEach((coach, index) => {
                            if (coach && typeof (coach) !== 'undefined') {
                                table += "<tr>";
                                table += "<td>";
                                table += "<select class=\"coachTeamsUpdate\" required id=\"selectCoach\" name=\"selectCoach\">";
                                response.juries.forEach((jury, index) => {
                                    if (jury && typeof (jury) !== 'undefined') {
                                        // console.log(jury.user_id + ' ' + coach.coachid);
                                        if (jury.user_id == coach.coachid){
                                            table += "<option selected value="+ jury.user_id +">" + jury.user_data['name_to_display'][0] + "</option>";
                                        }else{
                                            table += "<option value="+ jury.user_id +">" + jury.user_data['name_to_display'][0] + "</option>";
                                        }
                                    }
                                });
                                table += "</select>";
                                table += "</td>";
                                if (response.teamParam && typeof (response.teamParam) !== 'undefined') {
                                    table += "<td>";
                                    table += response.teamParam.Name;
                                    table += "</td>";
                                    table += "<td>";
                                    table += coach.date;
                                    table += "</td>";
                                    table += "<td>";
                                    table += coach.update_date;
                                    table += "</td>";
                                }
                                table += "<td id='errorUpdateCoachTeamTD'>";
                                table += "<button class='btn background-tech-color coachTeamsUpdate' data-id='"+ coach.id +"' data-teamid='"+ teamid +"' id='coachTeamsUpdateBtn'>Update</button>";
                                table += "</td>";
                                table += "<td>";
                                table += "<button class='btn background-tech-color coachTeamsUpdate' data-id='"+ coach.id +"' data-teamid='"+ teamid +"' id='coachTeamsDeleteBtn'>Delete</button>";
                                table += "</td>";
                                table += "</tr>";
                            }
                        });
                        $('#tbodyListAssociationsTeamCoach').append(table);
                        response.juries.forEach((value, index) => {
                            // console.log(value);
                            if (value && typeof (value) !== 'undefined') {
                                var select = '<option value=' + value.user_id +' >';
                                select +=  value.user_data['name_to_display'][0];
                                select += '</option>';
                                $('.coachTeams#selectCoach').append(select);
                            }
                        });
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

    //diplay team Members and alone user that can be add to the team
    function displayTeamsMember(){
        //on select change
        $(document).on('change','.teamManagement#selectTeam',function (e) {
            e.preventDefault();
            var teamid = $(this).val();
            if (teamid > 0) {


                //get team member
                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data:{
                        teamid: teamid,
                        action: 'getMembersByTeamId'
                    },
                }).done(function (response) {
                    if (response.success){
                        $('#teamContainer').empty();
                        var table = "<table class=\"table table-hover\">\n" +
                            "  <thead>\n" +
                            "    <tr>\n" +
                            "      <th scope=\"col\">Name*</th>\n" +
                            "      <th scope=\"col\">Surname*</th>\n" +
                            "      <th scope=\"col\">Email</th>\n" +
                            "      <th scope=\"col\">Country*</th>\n" +
                            "      <th scope=\"col\">Technology</th>\n" +
                            "      <th scope=\"col\">Business</th>\n" +
                            "      <th scope=\"col\">Design</th>\n" +
                            "      <th scope=\"col\">Update</th>\n" +
                            "      <th scope=\"col\">Remove From Team</th>\n" +
                            "    </tr>\n" +
                            "  </thead>\n" +
                            "  <tbody id='tbodyMembersTeam'>";
                        response.members.forEach((value, index) => {
                            if (value && typeof (value) !== 'undefined') {
                                table += "<tr>\n" +
                                    "      <td><input data-id="+ value.id +" placeholder='User name' value='"+ value.Name.stripSlashes() +"' class='userTeamUpdate' id='userName'></td>\n" +
                                    "      <td><input data-id="+ value.id +" placeholder='User Surname' value='"+ value.Surname.stripSlashes() +"' class='userTeamUpdate' id='userSurName'></td>\n" +
                                    "      <td>"+ value.Email.stripSlashes() +"</td>\n" +
                                    "      <td><input data-id="+ value.id +" placeholder='User Country' value='"+ value.Country.stripSlashes() +"' class='userTeamUpdate' id='userCountry'></td>\n" +
                                    "      <td><input data-id="+ value.id +" placeholder='User Technology' value='"+ value.Technology.stripSlashes() +"' class='userTeamUpdate' id='userTechnology'></td>\n" +
                                    "      <td><input data-id="+ value.id +" placeholder='User Business' value='"+ value.Business.stripSlashes() +"' class='userTeamUpdate' id='userBusiness'></td>\n" +
                                    "      <td><input data-id="+ value.id +" placeholder='User Design' value='"+ value.Design.stripSlashes() +"' class='userTeamUpdate' id='userDesign'></td>\n" +
                                    "      <td><button class='btn background-tech-color userTeamUpdate' data-id="+ value.id +" id='userTeamUpdateBtn'>Update</button></td>\n" +
                                    "      <td><button class='btn background-tech-color userTeamUpdate' data-id="+ value.id +" id='userTeamRemoveBtn'>Remove</button></td>\n" +
                                    "    </tr>";
                            }
                        });
                        table += "</tbody>\n" +
                            "</table>";
                        $('#teamContainer').append(table);


                        $.ajax({
                            url: ajaxurl,
                            method: "POST",
                            data:{
                                teamId: teamid,
                                action: 'getChallengeTitleForTeam'
                            },
                        }).done(function(response){
                            $('#challenge').html('<strong style="color:black !important">' + response.title + '</strong>');
                            $('#teamName').html('<strong style="color:black !important">' + response.teamName + '</strong>');
                        })




                    } else {
                        console.log(response);
                    }
                    return false;
                }).fail(function () {
                    return false;
                });



                //get alone user
                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data:{
                        teamid: teamid,
                        action: 'getAloneMember'
                    },
                }).done(function (response) {
                    if (response.success){
                        // console.log(response.members);
                        $('#addTeamMember').empty();
                        var select = '<select class="teamManagement" required id="selectAddUserTeam" name="selectAddUserTeam">';
                        if (response.members && response.members.length > 0){
                            response.members.forEach((value, index) => {
                                if (value && typeof (value) !== 'undefined') {
                                    select += '<option value=' + value.id +' >';
                                    select +=  value.Name;
                                    select +=  ' ';
                                    select +=  value.Surname;
                                    select += '</option>';
                                }
                            });
                        } else{
                            select += '<option selected disabled>';
                            select +=  'No user without team.';
                            select += '</option>';
                        }
                        select += '</select>';
                        $('#addTeamMember').append('<h2 Class="title-pluginNeosTeamManagement title-plugin text-tech-color">Add Team Member :</h2>');
                        $('#addTeamMember').append(select);
                        $('#addTeamMember').append('<br>');
                        $('#addTeamMember').append('<br>');
                        $('#addTeamMember').append("<button class='btn mb-5 background-tech-color userTeamUpdate' data-id="+ teamid +" id='userTeamAddBtn'>Add to team</button>");
                    } else {
                        console.log(response);
                    }
                    return false;
                }).fail(function () {
                    return false;
                });



                //get list coach available for team
                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data:{
                        teamid: teamid,
                        action: 'getListCoachAvailableForTeam'
                    },
                }).done(function (response) {
                    if (response.success){
                        $('#containerSelectCoach').empty();
                        var select = 'Select a coach:';
                        var select = '<select class="coachTeams mb-3" required id="selectCoach" name="selectCoach">';
                        response.juries.forEach((value, index) => {
                            // console.log(value);
                            if (value && typeof (value) !== 'undefined') {
                                select += '<option value=' + value.user_id +' >';
                                select +=  value.user_data['name_to_display'][0];
                                select += '</option>';
                            }
                        });
                        select += '</select>';
                        $('#containerSelectCoach').append(select);
                        $('#containerSelectCoach').append('<br>');
                        $('#containerSelectCoach').append('<button class="btn background-tech-color paytone coachTeams" data-id="'+ teamid +'" id="coachTeamsBtn">Assigned</button>');
                    } else {
                        console.log(response);
                    }
                    return false;
                }).fail(function () {
                    return false;
                });



                //get list coach assigned to team
                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data:{
                        teamid: teamid,
                        action: 'getListCoachAssignedToTeam'
                    },
                }).done(function (response) {
                    if (response.success){
                        $('#listAssociationsTeamCoach').empty();
                        var table = "<table class=\"table table-hover\">\n" +
                            "  <thead>\n" +
                            "    <tr>\n" +
                            "      <th scope=\"col\">Coach</th>\n" +
                            "      <th scope=\"col\">Team</th>\n" +
                            "      <th scope=\"col\">Date</th>\n" +
                            "      <th scope=\"col\">Updated Date</th>\n" +
                            "      <th scope=\"col\">Update</th>\n" +
                            "      <th scope=\"col\">Delete</th>\n" +
                            "    </tr>\n" +
                            "  </thead>\n" +
                            "  <tbody id='tbodyListAssociationsTeamCoach'>";
                        response.coachTeams.forEach((coach, index) => {
                            if (coach && typeof (coach) !== 'undefined') {
                                table += "<tr>";
                                table += "<td>";
                                table += "<select class=\"coachTeamsUpdate\" required id=\"selectCoach\" name=\"selectCoach\">";
                                response.juries.forEach((jury, index) => {
                                    if (jury && typeof (jury) !== 'undefined') {
                                        console.log(jury.user_id + ' ' + coach.coachid);
                                        if (jury.user_id == coach.coachid){
                                            table += "<option selected value="+ jury.user_id +">" + jury.user_data['name_to_display'][0] + "</option>";
                                        }else{
                                            table += "<option value="+ jury.user_id +">" + jury.user_data['name_to_display'][0] + "</option>";
                                        }
                                    }
                                });
                                table += "</select>";
                                table += "</td>";
                                if (response.teamParam && typeof (response.teamParam) !== 'undefined') {
                                    table += "<td>";
                                    table += response.teamParam.Name;
                                    table += "</td>";
                                    table += "<td>";
                                    table += coach.date;
                                    table += "</td>";
                                    table += "<td>";
                                    table += coach.update_date;
                                    table += "</td>";
                                }
                                table += "<td id='errorUpdateCoachTeamTD'>";
                                table += "<button class='btn background-tech-color coachTeamsUpdate' data-id='"+ coach.id +"' data-teamid='"+ teamid +"' id='coachTeamsUpdateBtn'>Update</button>";
                                table += "</td>";
                                table += "<td>";
                                table += "<button class='btn background-tech-color coachTeamsUpdate' data-id='"+ coach.id +"' data-teamid='"+ teamid +"' id='coachTeamsDeleteBtn'>Delete</button>";
                                table += "</td>";
                                table += "</tr>";
                            }
                        });
                        table += "</tbody>\n" +
                            "</table>";
                        $('#listAssociationsTeamCoach').append(table);
                    } else {
                        console.log(response);
                    }
                    return false;
                }).fail(function () {
                    return false;
                });
            }
        });


        /*****************************
         * ***********************
         * ********************
         * *******************
         * ******************
         * on document ready
         * ***************
         * *************
         * *******************
         */
            //diplay team Members and alone user that can be add to the team
        var teamid = $('.teamManagement#selectTeam').val();
        if (teamid > 0) {
            //get team member
            $.ajax({
                url: ajaxurl,
                method: "POST",
                data:{
                    teamid: teamid,
                    action: 'getMembersByTeamId'
                },
            }).done(function (response) {
                if (response.success){
                    $('#teamContainer').empty();
                    var table = "<table class=\"table table-hover\">\n" +
                        "  <thead>\n" +
                        "    <tr>\n" +
                        "      <th scope=\"col\">Name*</th>\n" +
                        "      <th scope=\"col\">Surname*</th>\n" +
                        "      <th scope=\"col\">Email</th>\n" +
                        "      <th scope=\"col\">Country*</th>\n" +
                        "      <th scope=\"col\">Technology</th>\n" +
                        "      <th scope=\"col\">Business</th>\n" +
                        "      <th scope=\"col\">Design</th>\n" +
                        "      <th scope=\"col\">Update</th>\n" +
                        "      <th scope=\"col\">Remove From Team</th>\n" +
                        "    </tr>\n" +
                        "  </thead>\n" +
                        "  <tbody id='tbodyMembersTeam'>";
                    response.members.forEach((value, index) => {
                        if (value && typeof (value) !== 'undefined') {
                            table += "<tr>\n" +
                                "      <td><input data-id="+ value.id +" placeholder='User name' value='"+ value.Name.stripSlashes() +"' class='userTeamUpdate' id='userName'></td>\n" +
                                "      <td><input data-id="+ value.id +" placeholder='User Surname' value='"+ value.Surname.stripSlashes() +"' class='userTeamUpdate' id='userSurName'></td>\n" +
                                "      <td>"+ value.Email.stripSlashes() +"</td>\n" +
                                "      <td><input data-id="+ value.id +" placeholder='User Country' value='"+ value.Country.stripSlashes() +"' class='userTeamUpdate' id='userCountry'></td>\n" +
                                "      <td><input data-id="+ value.id +" placeholder='User Technology' value='"+ value.Technology.stripSlashes() +"' class='userTeamUpdate' id='userTechnology'></td>\n" +
                                "      <td><input data-id="+ value.id +" placeholder='User Business' value='"+ value.Business.stripSlashes() +"' class='userTeamUpdate' id='userBusiness'></td>\n" +
                                "      <td><input data-id="+ value.id +" placeholder='User Design' value='"+ value.Design.stripSlashes() +"' class='userTeamUpdate' id='userDesign'></td>\n" +
                                "      <td><button class='btn background-tech-color userTeamUpdate' data-id="+ value.id +" id='userTeamUpdateBtn'>Update</button></td>\n" +
                                "      <td><button class='btn background-tech-color userTeamUpdate' data-id="+ value.id +" id='userTeamRemoveBtn'>Remove</button></td>\n" +
                                "    </tr>";
                        }
                    });
                    table += "</tbody>\n" +
                        "</table>";
                    $('#teamContainer').append(table);

                    $.ajax({
                        url: ajaxurl,
                        method: "POST",
                        data:{
                            teamId: teamid,
                            action: 'getChallengeTitleForTeam'
                        },
                    }).done(function(response){
                        $('#challenge').html('<strong style="color:black !important">' + response.title + '</strong>');
                        $('#teamName').html('<strong style="color:black !important">' + response.teamName + '</strong>');
                    })

                } else {
                    console.log(response);
                }
                return false;
            }).fail(function () {
                return false;
            });



            //get alone user
            $.ajax({
                url: ajaxurl,
                method: "POST",
                data:{
                    teamid: teamid,
                    action: 'getAloneMember'
                },
            }).done(function (response) {
                if (response.success){
                    // console.log(response.members);
                    $('#addTeamMember').empty();
                    var select = '<select class="teamManagement" required id="selectAddUserTeam" name="selectAddUserTeam">';
                    if (response.members  && response.members.length > 0){
                        response.members.forEach((value, index) => {
                            if (value && typeof (value) !== 'undefined') {
                                select += '<option value=' + value.id +' >';
                                select +=  value.Name;
                                select +=  ' ';
                                select +=  value.Surname;
                                select += '</option>';
                            }
                        });
                    } else{
                        select += '<option selected disabled>';
                        select +=  'No user without team.';
                        select += '</option>';
                    }
                    select += '</select>';
                    $('#addTeamMember').append('<h2 Class="title-pluginNeosTeamManagement title-plugin text-tech-color">Add Team\'s Member :</h2>');
                    $('#addTeamMember').append(select);
                    $('#addTeamMember').append('<br>');
                    $('#addTeamMember').append('<br>');
                    $('#addTeamMember').append("<button class='btn mb-5 background-tech-color userTeamUpdate' data-id="+ teamid +" id='userTeamAddBtn'>Add to team</button>");
                } else {
                    console.log(response);
                }
                return false;
            }).fail(function () {
                return false;
            });



            //get list coach available for team
            $.ajax({
                url: ajaxurl,
                method: "POST",
                data:{
                    teamid: teamid,
                    action: 'getListCoachAvailableForTeam'
                },
            }).done(function (response) {
                if (response.success){
                    $('#containerSelectCoach').empty();
                    var select = 'Select a coach:';
                    var select = '<select class="coachTeams mb-3" required id="selectCoach" name="selectCoach">';
                    response.juries.forEach((value, index) => {
                        // console.log(value);
                        if (value && typeof (value) !== 'undefined') {
                            select += '<option value=' + value.user_id +' >';
                            select +=  value.user_data['name_to_display'][0];
                            select += '</option>';
                        }
                    });
                    select += '</select>';
                    $('#containerSelectCoach').append(select);
                    $('#containerSelectCoach').append('<br>');
                    $('#containerSelectCoach').append('<button class="btn background-tech-color paytone coachTeams" data-id="'+ teamid +'" id="coachTeamsBtn">Assigned</button>');
                } else {
                    console.log(response);
                }
                return false;
            }).fail(function () {
                return false;
            });



            //get list coach assigned to team
            $.ajax({
                url: ajaxurl,
                method: "POST",
                data:{
                    teamid: teamid,
                    action: 'getListCoachAssignedToTeam'
                },
            }).done(function (response) {
                if (response.success){
                    $('#listAssociationsTeamCoach').empty();
                    var table = "<table class=\"table table-hover\">\n" +
                        "  <thead>\n" +
                        "    <tr>\n" +
                        "      <th scope=\"col\">Coach</th>\n" +
                        "      <th scope=\"col\">Team</th>\n" +
                        "      <th scope=\"col\">Date</th>\n" +
                        "      <th scope=\"col\">Updated Date</th>\n" +
                        "      <th scope=\"col\">Update</th>\n" +
                        "      <th scope=\"col\">Delete</th>\n" +
                        "    </tr>\n" +
                        "  </thead>\n" +
                        "  <tbody id='tbodyListAssociationsTeamCoach'>";
                    response.coachTeams.forEach((coach, index) => {
                        if (coach && typeof (coach) !== 'undefined') {
                            table += "<tr>";
                            table += "<td>";
                            table += "<select class=\"coachTeamsUpdate\" required id=\"selectCoach\" name=\"selectCoach\">";
                            response.juries.forEach((jury, index) => {
                                if (jury && typeof (jury) !== 'undefined') {
                                    // console.log(jury.user_id + ' ' + coach.coachid);
                                    if (jury.user_id == coach.coachid){
                                        table += "<option selected value="+ jury.user_id +">" + jury.user_data['name_to_display'][0] + "</option>";
                                    }else{
                                        table += "<option value="+ jury.user_id +">" + jury.user_data['name_to_display'][0] + "</option>";
                                    }
                                }
                            });
                            table += "</select>";
                            table += "</td>";
                            if (response.teamParam && typeof (response.teamParam) !== 'undefined') {
                                table += "<td>";
                                table += response.teamParam.Name;
                                table += "</td>";
                                table += "<td>";
                                table += coach.date;
                                table += "</td>";
                                table += "<td>";
                                table += coach.update_date;
                                table += "</td>";
                            }
                            table += "<td  id='errorUpdateCoachTeamTD'>";
                            table += "<button class='btn background-tech-color coachTeamsUpdate' data-id='"+ coach.id +"' data-teamid='"+ teamid +"' id='coachTeamsUpdateBtn'>Update</button>";
                            table += "</td>";
                            table += "<td>";
                            table += "<button class='btn background-tech-color coachTeamsUpdate' data-id='"+ coach.id +"' data-teamid='"+ teamid +"' id='coachTeamsDeleteBtn'>Delete</button>";
                            table += "</td>";
                            table += "</tr>";
                        }
                    });
                    table += "</tbody>\n" +
                        "</table>";
                    $('#listAssociationsTeamCoach').append(table);
                } else {
                    console.log(response);
                }
                return false;
            }).fail(function () {
                return false;
            });
        }
    }


    function addUserTeam(){
        $(document).on('click','.userTeamUpdate#userTeamAddBtn',function (e) {
            e.preventDefault();
            var teamid = $(this).attr('data-id');
            var userid = $('.teamManagement#selectAddUserTeam').val();

            if (userid > 0 && teamid > 0) {
                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data:{
                        userid: userid,
                        teamid: teamid,
                        action: 'AddUserTeam'
                    },
                }).done(function (response) {
                    if (response.success){
                        if (response.user && typeof (response.user) !== 'undefined') {
                            var value = response.user;
                            var table = "<tr>\n" +
                                "      <td><input data-id="+ value.id +" placeholder='User name' value='"+ value.Name.stripSlashes() +"' class='userTeamUpdate' id='userName'></td>\n" +
                                "      <td><input data-id="+ value.id +" placeholder='User Surname' value='"+ value.Surname.stripSlashes() +"' class='userTeamUpdate' id='userSurName'></td>\n" +
                                "      <td>"+ value.Email.stripSlashes() +"</td>\n" +
                                "      <td><input data-id="+ value.id +" placeholder='User Country' value='"+ value.Country.stripSlashes() +"' class='userTeamUpdate' id='userCountry'></td>\n" +
                                "      <td><input data-id="+ value.id +" placeholder='User Technology' value='"+ value.Technology.stripSlashes() +"' class='userTeamUpdate' id='userTechnology'></td>\n" +
                                "      <td><input data-id="+ value.id +" placeholder='User Business' value='"+ value.Business.stripSlashes() +"' class='userTeamUpdate' id='userBusiness'></td>\n" +
                                "      <td><input data-id="+ value.id +" placeholder='User Design' value='"+ value.Design.stripSlashes() +"' class='userTeamUpdate' id='userDesign'></td>\n" +
                                "      <td><button class='btn background-tech-color userTeamUpdate' data-id="+ value.id +" id='userTeamUpdateBtn'>Update</button></td>\n" +
                                "      <td><button class='btn background-tech-color userTeamUpdate' data-id="+ value.id +" id='userTeamRemoveBtn'>Remove</button></td>\n" +
                                "    </tr>";
                        }
                        $('#tbodyMembersTeam').append(table);
                        $(".teamManagement#selectAddUserTeam option[value='"+ userid +"']").remove();
                        // location.reload(true);
                        if ($('.teamManagement#selectAddUserTeam option').length == 0) {
                            $('.teamManagement#selectAddUserTeam').replaceWith('<p class="text-danger">No individual member available.</p>');
                        }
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


    function updateUserTeam(){
        $(document).on('click','.userTeamUpdate#userTeamUpdateBtn',function (e) {
            e.preventDefault();
            var userid = $(this).attr('data-id');
            var userName = $('.userTeamUpdate#userName').filter('[data-id='+ userid +']').val();
            var userSurName = $('.userTeamUpdate#userSurName').filter('[data-id='+ userid +']').val();
            var userCountry = $('.userTeamUpdate#userCountry').filter('[data-id='+ userid +']').val();
            var userTechnology = $('.userTeamUpdate#userTechnology').filter('[data-id='+ userid +']').val();
            var userBusiness = $('.userTeamUpdate#userBusiness').filter('[data-id='+ userid +']').val();
            var userDesign = $('.userTeamUpdate#userDesign').filter('[data-id='+ userid +']').val();

            if (userid > 0 && $.trim(userName) != "" && $.trim(userSurName) != "" && $.trim(userCountry) != "") {
                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data:{
                        userid: userid,
                        userName: userName,
                        userSurName: userSurName,
                        userCountry: userCountry,
                        userTechnology: userTechnology,
                        userBusiness: userBusiness,
                        userDesign: userDesign,
                        action: 'UpdateUserTeam'
                    },
                }).done(function (response) {
                    if (response.success){
                        // location.reload(true);
                        alert('User has been correctly updated');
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

    function removeUserTeam(){
        $(document).on('click','.userTeamUpdate#userTeamRemoveBtn',function (e) {
            e.preventDefault();
            var userid = $(this).attr('data-id');
            var parent = $(this).parent().parent();
            var name = $('.userTeamUpdate#userName').filter('[data-id='+ userid +']').val();
            var surname = $('.userTeamUpdate#userName').filter('[data-id='+ userid +']').val();
            if (userid > 0) {
                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data:{
                        userid: userid,
                        action: 'RemoveUserTeam'
                    },
                }).done(function (response) {
                    if (response.success){
                        // location.reload(true);
                        parent.remove();
                        if (name && typeof (name) !== 'undefined' && surname && typeof (surname) !== 'undefined') {
                            var select = '<option value=' + userid +' >';
                            select +=  name;
                            select +=  ' ';
                            select +=  surname;
                            select += '</option>';
                        }
                        $('.teamManagement#selectAddUserTeam').append(select);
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

    $(document).ready(function(){
        createCoachTeam();
        updateCoachTeam();
        deleteCoachTeam();
        displayTeamsMember();
        addUserTeam();
        updateUserTeam();
        removeUserTeam();
        createTeam();
    });
});
