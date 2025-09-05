jQuery(function ($) {

    String.prototype.stripSlashes = function () {
        return this.replace(/\\(.)/mg, "$1");
    }

    /********************
     * **************
     * **************
     * NEOS THEME SETTINGS
     * *****************
     * ******************
     * ****************
     */

    //function to update color of texts on the site
    function UpdateGeneralSettings() {
        $("#formUpdateGeneralSettings").submit(function (e) {
            e.preventDefault();
            var form_data = new FormData();
            form_data.append('formData', $("#formUpdateGeneralSettings").serialize());
            form_data.append('action', 'UpdateGeneralSettings');
            var files = [];
            $('input[name="arrowLeftPresentationHackaton"]').each(function (key, value) {
                // console.log($('input[name="project_files"]')[key].files[0]);
                form_data.append('arrowLeft', $('input[name="arrowLeftPresentationHackaton"]')[key].files[0]);
            });
            $('input[name="arrowRightPresentationHackaton"]').each(function (key, value) {
                // console.log($('input[name="project_files"]')[key].files[0]);
                form_data.append('arrowRight', $('input[name="arrowRightPresentationHackaton"]')[key].files[0]);
            });
            $('input[name="backgroundImageSettingsHackaton"]').each(function (key, value) {
                // console.log($('input[name="project_files"]')[key].files[0]);
                form_data.append('backgroundImage', $('input[name="backgroundImageSettingsHackaton"]')[key].files[0]);
            });
            $('input[name="iconSettingsHackaton"]').each(function (key, value) {
                // console.log($('input[name="project_files"]')[key].files[0]);
                form_data.append('iconImage', $('input[name="iconSettingsHackaton"]')[key].files[0]);
            });
            $('input[name="imageMenuSettingsHackaton"]').each(function (key, value) {
                // console.log($('input[name="project_files"]')[key].files[0]);
                form_data.append('imgMenu', $('input[name="imageMenuSettingsHackaton"]')[key].files[0]);
            });
            var success = true;
            $.ajax({
                url: ajaxurl,
                method: "POST",
                dataType: 'json',
                data: form_data,
                contentType: false,
                processData: false,
            }).done(function (response) {
                if (response.success) {
                    location.reload(true);
                } else {
                    console.log('erreur');
                }
                return false;
            }).fail(function () {
                return false;
            });

            return false;
        })
    }


    //function to update informations about organizer
    function updateOrganizerInformations() {
        $(document).on('click', '.updateHackaton#updateOrganizerBtn', function (e) {
            e.preventDefault();
            var email = $('.updateHackaton#emailOrganizerHackaton').val();
            var address = $('.updateHackaton#addressOrganizerHackaton').val();
            var facebook = $('.updateHackaton#facebookOrganizerHackaton').val();
            var twitter = $('.updateHackaton#twitterOrganizerHackaton').val();

            if ($.trim(email) != "" && $.trim(address) != "" && $.trim(facebook) != "" && $.trim(twitter) != "") {
                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data: {
                        email: email,
                        address: address,
                        facebook: facebook,
                        twitter: twitter,
                        action: 'UpdateOrganizerInformations'
                    },
                }).done(function (response) {
                    if (response.success) {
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


    //function to create parameters of the site
    function updateLandingPage() {
        $("#formUpdateLandingPage").submit(function (e) {
            e.preventDefault();
            $('.updateHackaton#titleHackaton').html(tinymce.get('titleHackaton').getContent());
            $('.updateHackaton#shortTitleHackaton').html(tinymce.get('shortTitleHackaton').getContent());
            var form_data = new FormData();
            form_data.append('formData', $("#formUpdateLandingPage").serialize());
            form_data.append('action', 'UpdateLandingPage');
            var files = [];
            $('input[name="backgroundLanding"]').each(function (key, value) {
                // console.log($('input[name="project_files"]')[key].files[0]);
                form_data.append(0, $('input[name="backgroundLanding"]')[key].files[0]);
            });
            var success = true;
            $.ajax({
                url: ajaxurl,
                method: "POST",
                dataType: 'json',
                data: form_data,
                contentType: false,
                processData: false,
            }).done(function (response) {
                if (response.success) {
                    location.reload(true);
                } else {
                    console.log('erreur');
                }
                return false;
            }).fail(function () {
                return false;
            });

            return false;
        })
    }


    //function to create parameters of the site
    function updateContext() {
        $("#formUpdateContext").submit(function (e) {
            e.preventDefault();
            $('.updateHackaton#contextHackaton').html(tinymce.get('titleHackaton').getContent());
            var form_data = new FormData();
            form_data.append('formData', $("#formUpdateContext").serialize());
            form_data.append('action', 'UpdateContext');
            var files = [];
            $('input[name="backgroundContext"]').each(function (key, value) {
                // console.log($('input[name="project_files"]')[key].files[0]);
                form_data.append(0, $('input[name="backgroundContext"]')[key].files[0]);
            });
            var success = true;
            $.ajax({
                url: ajaxurl,
                method: "POST",
                dataType: 'json',
                data: form_data,
                contentType: false,
                processData: false,
            }).done(function (response) {
                if (response.success) {
                    location.reload(true);
                } else {
                    console.log('erreur');
                }
                return false;
            }).fail(function () {
                return false;
            });

            return false;
        })
    }


    //function to update the stage
    function updateSiteStage() {
        $(document).on('click', '.siteStage#updateSiteStageBtn', function (e) {
            e.preventDefault();
            $(document).css('cursor', 'wait');
            var stage = $('.siteStage#selectStage').val();
            if (stage > 0) {
                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data: {
                        stage: stage,
                        action: 'UpdateSiteStageV2'
                    },
                }).done(function (response) {
                    if (response.success) {
                        $('.siteStage#changeStage').text("");
                        $('.siteStage#changeStage').text("Site stage updated to " + response.stageName + ".");
                        $(document).css('cursor', 'auto');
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


    //function to create a timeline event
    function createTimelineEvent() {
        // $(document).on('click', '.updateHackaton#createTimelineBtn', function (e) {
        //     e.preventDefault();
        //     $(document).css('cursor', 'wait');
        //     var label = $('.updateHackaton#addTimelineLabelHackaton').val();
        //     var date = $('.updateHackaton#addTimelineDateHackaton').val();
        //     if ($.trim(label) != "" && $.trim(date) != "") {
        //         $.ajax({
        //             url: ajaxurl,
        //             method: "POST",
        //             data: {
        //                 label: label,
        //                 date: date,
        //                 action: 'CreateTimelineEvent'
        //             },
        //         }).done(function (response) {
        //             if (response.success) {
        //                 location.reload(true);
        //             } else {
        //                 console.log(response);
        //             }
        //             return false;
        //         }).fail(function () {
        //             return false;
        //         });
        //     }
        // });
    }


    //function to update a timeline event
    function updateTimelineEvent() {
        $(document).on('click', '.updateHackaton#updateTimelineBtn', function (e) {
            e.preventDefault();
            $(document).css('cursor', 'wait');
            var timelineid = $(this).attr('timeline-id');
            var label = $('.updateHackaton#timelineLabelHackaton[timeline-id="' + timelineid + '"]').val();
            var date = $('.updateHackaton#timelineDateHackaton[timeline-id="' + timelineid + '"]').val();
            if (timelineid > 0 && $.trim(label) != "" && $.trim(date) != "") {
                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data: {
                        timelineid: timelineid,
                        label: label,
                        date: date,
                        action: 'UpdateTimelineEvent'
                    },
                }).done(function (response) {
                    if (response.success) {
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


    //function to delete a timeline event
    function deleteTimelineEvent() {
        $(document).on('click', '.updateHackaton#deleteTimelineBtn', function (e) {
            e.preventDefault();
            $(document).css('cursor', 'wait');
            var timelineid = $(this).attr('timeline-id');

            if (timelineid > 0) {
                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data: {
                        timelineid: timelineid,
                        action: 'DeleteTimelineEvent'
                    },
                }).done(function (response) {
                    if (response.success) {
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


    //function to update the background of the timeline part
    function updateBackgroundTimeline() {
        $("#formUpdateBackgroundTimeline").submit(function (e) {
            e.preventDefault();
            var form_data = new FormData();
            form_data.append('formData', $("#formUpdateBackgroundTimeline").serialize());
            form_data.append('action', 'UpdateBackgroundTimeline');
            var files = [];
            $('input[name="backgroundTimeline"]').each(function (key, value) {
                form_data.append(0, $('input[name="backgroundTimeline"]')[key].files[0]);
            });
            var success = true;
            $.ajax({
                url: ajaxurl,
                method: "POST",
                dataType: 'json',
                data: form_data,
                contentType: false,
                processData: false,
            }).done(function (response) {
                if (response.success) {
                    location.reload(true);
                } else {
                    console.log('erreur');
                }
                return false;
            }).fail(function () {
                return false;
            });

            return false;
        })
    }


    //function to add a row to timeline table
    function addRowSupportingPartners() {
        // $(document).on('click', '.updateHackaton#addRowSupportingPartners', function (e) {
        //     e.preventDefault();
        //     if ($('.updateHackaton#createPartnerBtn').length < 1) {
        //         var max = $('#tbodyPartnersPluginTheme').find('tr').length + 1;
        //         var row = '<form name="formCreatePartners" id="formCreatePartners" method="post">';
        //         row += '<p>New partner :</p>';
        //         row += '<table class="table table-hover">';
        //         row += '<thead>';
        //         row += '<tr>';
        //         row += '<th scope="col">Name</th>';
        //         row += '<th scope="col">In Header</th>';
        //         row += '<th scope="col">Order (Define in which position the logo must appear</th>';
        //         row += '<th scope="col">Logo</th>';
        //         row += '<th scope="col">Update</th>';
        //         row += '<th scope="col">Delete</th>';
        //         row += '</tr>';
        //         row += '</thead>';
        //         row += '<tbody">';
        //         row += '<tr>';
        //         row += '<td><input type="text" class="updateHackaton" id="addTooltipLogopartnersHackaton" name="tooltipPartner" placeholder="Name"></td>';
        //         row += '<td class="text-center"><input type="radio" class="updateHackaton" id="addHeaderLogopartnersHackaton" name="headerPartner" value="1">Yes';
        //         row += '<input type="radio" class="updateHackaton" id="addHeaderLogopartnersHackaton" name="headerPartner" value="0">No</td>';
        //         row += '<td><input type="number" min="1" max="' + max + '" class="updateHackaton" id="addOrderLogopartnersHackaton" name="orderPartner"></td>';
        //         row += '<td><input type="file" accept="jpg, png, jpeg" class="updateHackaton" id="addImgPartnersHackaton" name="addlogoPartner"></td>';
        //         row += '<td><button type="submit" class="btn background-tech-color updateHackaton mr-3" id="createPartnerBtn">Create</button></td>';
        //         row += '<td></td>';
        //         row += '</tr>';
        //         row += '</tbody>';
        //         row += '</table>';
        //         row += '</form>';
        //         $('#current-partners').append(row);
        //     }
        // });
    }

    //function to create a partner
    function createPartner() {
        // $(document).on('submit', '#formCreatePartners', function (e) {
        //     e.preventDefault();
        //     var form_data = new FormData();
        //     form_data.append('formData', $('#formCreatePartners').serialize());
        //     form_data.append('action', 'CreatePartner');
        //     var files = [];
        //     $('input[name="addlogoPartner"]').each(function (key, value) {
        //         form_data.append(0, $('input[name="addlogoPartner"]')[key].files[0]);
        //     });
        //     var success = true;
        //     $.ajax({
        //         url: ajaxurl,
        //         method: "POST",
        //         dataType: 'json',
        //         data: form_data,
        //         contentType: false,
        //         processData: false,
        //     }).done(function (response) {
        //         if (response.success) {
        //             location.reload(true);
        //         } else {
        //             console.log('erreur');
        //         }
        //         return false;
        //     }).fail(function () {
        //         return false;
        //     });
        //     return false;
        // });
    }


    //function to update a partner
    function updatePartner() {
        // $(document).on('click', '.updateHackaton.updatePartnersBtn', function (e) {
        //     e.preventDefault();
        //     var partnerid = $(this).attr('logopartner-id');
        //     if (partnerid > 0) {
        //         $('.formUpdatePartners[logopartner-id="' + partnerid + '"]').submit(function (e) {
        //             e.preventDefault();
        //             var form_data = new FormData();
        //             form_data.append('formData', $('.formUpdatePartners[logopartner-id="' + partnerid + '"]').serialize());
        //             form_data.append('action', 'UpdatePartner');
        //             var files = [];
        //             $('input[name="logoPartner"][logopartner-id="' + partnerid + '"]').each(function (key, value) {
        //                 form_data.append(0, $('input[name="logoPartner"][logopartner-id="' + partnerid + '"]')[key].files[0]);
        //             });
        //             var success = true;
        //             $.ajax({
        //                 url: ajaxurl,
        //                 method: "POST",
        //                 dataType: 'json',
        //                 data: form_data,
        //                 contentType: false,
        //                 processData: false,
        //             }).done(function (response) {
        //                 if (response.success) {
        //                     location.reload(true);
        //                 } else {
        //                     console.log('erreur');
        //                 }
        //                 return false;
        //             }).fail(function () {
        //                 return false;
        //             });
        //             return false;
        //         })
        //         $('.formUpdatePartners[logopartner-id="' + partnerid + '"]').submit();
        //     }
        // })
    }


    //function to delete a partner
    function deletePartner() {
        $(document).on('click', '.updateHackaton#deletePartnersBtn', function (e) {
            e.preventDefault();
            $(document).css('cursor', 'wait');
            var logopartnerid = $(this).attr('logopartner-id');
            if (logopartnerid > 0) {
                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data: {
                        logopartnerid: logopartnerid,
                        action: 'DeletePartner'
                    },
                }).done(function (response) {
                    if (response.success) {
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


    //function to add a row to timeline table
    function addRowContacts() {
        // $(document).on('click', '.updateHackaton#addRowContacts', function (e) {
        //     e.preventDefault();
        //     if ($('.updateHackaton#createContactBtn').length < 1) {
        //         var max = $('#tbodyContactsPluginTheme').find('tr').length + 1;
        //         var row = '<form name="formCreateContacts" id="formCreateContacts" method="post">';
        //         row += '<p>New contact :</p>';
        //         row += '<table class="table table-hover">';
        //         row += '<thead>';
        //         row += '<tr>';
        //         row += '<th scope="col">Name</th>';
        //         row += '<th scope="col">Company</th>';
        //         row += '<th scope="col">Order (Define in which position the contact must appear</th>';
        //         row += '<th scope="col">Logo</th>';
        //         row += '<th scope="col">Update</th>';
        //         row += '<th scope="col">Delete</th>';
        //         row += '</tr>';
        //         row += '</thead>';
        //         row += '<tbody">';
        //         row += '<tr>';
        //         row += '<td><input type="text" class="updateHackaton" id="nameContactHackaton" name="addNameContactHackaton"></td>';
        //         row += '<td class="text-center"><input type="text" class="updateHackaton" id="companyContactHackaton" name="addCompanyContactHackaton"></td>';
        //         row += '<td><input type="number" min="1" max="' + max + '" class="updateHackaton" id="orderContactHackaton" name="addOrderContactHackaton"></td>';
        //         row += '<td><input type="file" accept="jpg, png, jpeg" class="updateHackaton" id="addImgContactsHackaton" name="addlogoContact"></td>';
        //         row += '<td><button type="submit" class="btn background-tech-color updateHackaton mr-3" id="createContactBtn">Create</button></td>';
        //         row += '<td></td>';
        //         row += '</tr>';
        //         row += '</tbody>';
        //         row += '</table>';
        //         row += '</form>';
        //         $('#current-contacts').append(row);
        //     }
        // });
    }

    //function to create a contact
    function createContact() {
        // $(document).on('submit', '#formCreateContacts', function (e) {
        //     e.preventDefault();
        //     var form_data = new FormData();
        //     form_data.append('formData', $('#formCreateContacts').serialize());
        //     form_data.append('action', 'CreateContact');
        //     var files = [];
        //     $('input[name="addlogoContact"]').each(function (key, value) {
        //         form_data.append(0, $('input[name="addlogoContact"]')[key].files[0]);
        //     });
        //     var success = true;
        //     $.ajax({
        //         url: ajaxurl,
        //         method: "POST",
        //         dataType: 'json',
        //         data: form_data,
        //         contentType: false,
        //         processData: false,
        //     }).done(function (response) {
        //         if (response.success) {
        //             location.reload(true);
        //         } else {
        //             console.log('erreur');
        //         }
        //         return false;
        //     }).fail(function () {
        //         return false;
        //     });
        //     return false;
        // });
    }


    //function to update a contact
    function updateContact() {
        $(document).on('click', '.updateHackaton.updateContactsBtn', function (e) {
            // e.preventDefault();
            // var contactid = $(this).attr('contact-id');
            // if (contactid > 0) {
            //     $('.formUpdateContacts[contact-id="' + contactid + '"]').submit(function (e) {
            //         e.preventDefault();
            //         var form_data = new FormData();
            //         form_data.append('formData', $('.formUpdateContacts[contact-id="' + contactid + '"]').serialize());
            //         form_data.append('action', 'UpdateContact');
            //         var files = [];
            //         $('input[name="logoContact"][contact-id="' + contactid + '"]').each(function (key, value) {
            //             form_data.append(0, $('input[name="logoContact"][contact-id="' + contactid + '"]')[key].files[0]);
            //         });
            //         var success = true;
            //         $.ajax({
            //             url: ajaxurl,
            //             method: "POST",
            //             dataType: 'json',
            //             data: form_data,
            //             contentType: false,
            //             processData: false,
            //         }).done(function (response) {
            //             if (response.success) {
            //                 location.reload(true);
            //             } else {
            //                 console.log('erreur');
            //             }
            //             return false;
            //         }).fail(function () {
            //             return false;
            //         });
            //         return false;
            //     })
            //     $('.formUpdateContacts[contact-id="' + contactid + '"]').submit();
            // }
        })
    }



    //function to create parameters of the site
    function updateBackgroundContact() {
        $("#formUpdateContact").submit(function (e) {
            e.preventDefault();
            var form_data = new FormData();
            form_data.append('formData', $("#formUpdateContact").serialize());
            form_data.append('action', 'UpdateBackgroundContact');
            var files = [];
            $('input[name="backgroundContact"]').each(function (key, value) {
                // console.log($('input[name="project_files"]')[key].files[0]);
                form_data.append(0, $('input[name="backgroundContact"]')[key].files[0]);
            });
            var success = true;
            $.ajax({
                url: ajaxurl,
                method: "POST",
                dataType: 'json',
                data: form_data,
                contentType: false,
                processData: false,
            }).done(function (response) {
                if (response.success) {
                    location.reload(true);
                } else {
                    console.log('erreur');
                }
                return false;
            }).fail(function () {
                return false;
            });

            return false;
        })
    }


    //function to delete a contact
    function deleteContact() {
        $(document).on('click', '.updateHackaton#deleteContactsBtn', function (e) {
            e.preventDefault();
            $(document).css('cursor', 'wait');
            var contactid = $(this).attr('contact-id');
            if (contactid > 0) {
                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data: {
                        contactid: contactid,
                        action: 'DeleteContact'
                    },
                }).done(function (response) {
                    if (response.success) {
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

    //load tinymce to create stage
    function loadTinyMce() {
        //title
        tinymce.init({
            selector: '#titleHackaton',
            plugins: [
                'autolink lists link charmap preview hr',
                'searchreplace wordcount visualblocks fullscreen',
                'insertdatetime nonbreaking save',
                'paste'
            ],
            toolbar1: 'undo redo | styleselect | bold italic | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | link image | preview',
            image_advtab: true,
            menubar: false,
            branding: false,
            style_formats: [
                {
                    title: 'Headers', items: [
                        {title: 'Header 1', format: 'h1'},
                        {title: 'Header 2', format: 'h2'},
                        {title: 'Header 3', format: 'h3'},
                        {title: 'Header 4', format: 'h4'},
                        {title: 'Header 5', format: 'h5'},
                        {title: 'Header 6', format: 'h6'}
                    ]
                },
                {
                    title: 'Inline', items: [
                        {title: 'Bold', icon: 'bold', format: 'bold'},
                        {title: 'Italic', icon: 'italic', format: 'italic'},
                        {title: 'Underline', icon: 'underline', format: 'underline'},
                        {title: 'Strikethrough', icon: 'strikethrough', format: 'strikethrough'},
                        {title: 'Superscript', icon: 'superscript', format: 'superscript'},
                        {title: 'Subscript', icon: 'subscript', format: 'subscript'}
                    ]
                },
                {
                    title: 'Blocks', items: [
                        {title: 'Paragraph', format: 'p'},
                        {title: 'Blockquote', format: 'blockquote'}
                    ]
                },
                {
                    title: 'Alignment', items: [
                        {title: 'Left', icon: 'alignleft', format: 'alignleft'},
                        {title: 'Center', icon: 'aligncenter', format: 'aligncenter'},
                        {title: 'Right', icon: 'alignright', format: 'alignright'},
                        {title: 'Justify', icon: 'alignjustify', format: 'alignjustify'}
                    ]
                }
            ],
        });

        tinymce.init({
            selector: '#shortTitleHackaton',
            plugins: [
                'autolink lists link charmap preview hr',
                'searchreplace wordcount visualblocks fullscreen',
                'insertdatetime nonbreaking save',
                'paste'
            ],
            toolbar1: 'undo redo | styleselect | bold italic | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | link image | preview',
            image_advtab: true,
            menubar: false,
            branding: false,
            style_formats: [
                {
                    title: 'Headers', items: [
                        {title: 'Header 1', format: 'h1'},
                        {title: 'Header 2', format: 'h2'},
                        {title: 'Header 3', format: 'h3'},
                        {title: 'Header 4', format: 'h4'},
                        {title: 'Header 5', format: 'h5'},
                        {title: 'Header 6', format: 'h6'}
                    ]
                },
                {
                    title: 'Inline', items: [
                        {title: 'Bold', icon: 'bold', format: 'bold'},
                        {title: 'Italic', icon: 'italic', format: 'italic'},
                        {title: 'Underline', icon: 'underline', format: 'underline'},
                        {title: 'Strikethrough', icon: 'strikethrough', format: 'strikethrough'},
                        {title: 'Superscript', icon: 'superscript', format: 'superscript'},
                        {title: 'Subscript', icon: 'subscript', format: 'subscript'}
                    ]
                },
                {
                    title: 'Blocks', items: [
                        {title: 'Paragraph', format: 'p'},
                        {title: 'Blockquote', format: 'blockquote'}
                    ]
                },
                {
                    title: 'Alignment', items: [
                        {title: 'Left', icon: 'alignleft', format: 'alignleft'},
                        {title: 'Center', icon: 'aligncenter', format: 'aligncenter'},
                        {title: 'Right', icon: 'alignright', format: 'alignright'},
                        {title: 'Justify', icon: 'alignjustify', format: 'alignjustify'}
                    ]
                }
            ],
        });


        tinymce.init({
            selector: '#subTitleHackaton',
            plugins: [
                'autolink lists link charmap preview hr',
                'searchreplace wordcount visualblocks fullscreen',
                'insertdatetime nonbreaking save',
                'paste'
            ],
            toolbar1: 'undo redo | styleselect | bold italic | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | link image | preview',
            image_advtab: true,
            menubar: false,
            branding: false,
            style_formats: [
                {
                    title: 'Headers', items: [
                        {title: 'Header 1', format: 'h1'},
                        {title: 'Header 2', format: 'h2'},
                        {title: 'Header 3', format: 'h3'},
                        {title: 'Header 4', format: 'h4'},
                        {title: 'Header 5', format: 'h5'},
                        {title: 'Header 6', format: 'h6'}
                    ]
                },
                {
                    title: 'Inline', items: [
                        {title: 'Bold', icon: 'bold', format: 'bold'},
                        {title: 'Italic', icon: 'italic', format: 'italic'},
                        {title: 'Underline', icon: 'underline', format: 'underline'},
                        {title: 'Strikethrough', icon: 'strikethrough', format: 'strikethrough'},
                        {title: 'Superscript', icon: 'superscript', format: 'superscript'},
                        {title: 'Subscript', icon: 'subscript', format: 'subscript'}
                    ]
                },
                {
                    title: 'Blocks', items: [
                        {title: 'Paragraph', format: 'p'},
                        {title: 'Blockquote', format: 'blockquote'}
                    ]
                },
                {
                    title: 'Alignment', items: [
                        {title: 'Left', icon: 'alignleft', format: 'alignleft'},
                        {title: 'Center', icon: 'aligncenter', format: 'aligncenter'},
                        {title: 'Right', icon: 'alignright', format: 'alignright'},
                        {title: 'Justify', icon: 'alignjustify', format: 'alignjustify'}
                    ]
                }
            ]
        });


        tinymce.init({
            selector: '#contextHackaton',
            plugins: [
                'autolink lists link charmap preview hr',
                'searchreplace wordcount visualblocks fullscreen',
                'insertdatetime nonbreaking save',
                'paste'
            ],
            toolbar1: 'undo redo | styleselect | bold italic | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | link image | preview',
            image_advtab: true,
            menubar: false,
            branding: false,
            style_formats: [
                {
                    title: 'Headers', items: [
                        {title: 'Header 1', format: 'h1'},
                        {title: 'Header 2', format: 'h2'},
                        {title: 'Header 3', format: 'h3'},
                        {title: 'Header 4', format: 'h4'},
                        {title: 'Header 5', format: 'h5'},
                        {title: 'Header 6', format: 'h6'}
                    ]
                },
                {
                    title: 'Inline', items: [
                        {title: 'Bold', icon: 'bold', format: 'bold'},
                        {title: 'Italic', icon: 'italic', format: 'italic'},
                        {title: 'Underline', icon: 'underline', format: 'underline'},
                        {title: 'Strikethrough', icon: 'strikethrough', format: 'strikethrough'},
                        {title: 'Superscript', icon: 'superscript', format: 'superscript'},
                        {title: 'Subscript', icon: 'subscript', format: 'subscript'}
                    ]
                },
                {
                    title: 'Blocks', items: [
                        {title: 'Paragraph', format: 'p'},
                        {title: 'Blockquote', format: 'blockquote'}
                    ]
                },
                {
                    title: 'Alignment', items: [
                        {title: 'Left', icon: 'alignleft', format: 'alignleft'},
                        {title: 'Center', icon: 'aligncenter', format: 'aligncenter'},
                        {title: 'Right', icon: 'alignright', format: 'alignright'},
                        {title: 'Justify', icon: 'alignjustify', format: 'alignjustify'}
                    ]
                }
            ],
        });
    }


    function switchPart() {
        //general settings
        $('#generalSettingsPart, #titleGeneralSettings').on('click', function (e) {
            e.preventDefault();
            if ($('#generalSettings').css('display') == 'none') {
                $('#generalSettings').slideDown();
                $('html, body').animate({
                    scrollTop: $('#titleGeneralSettings').offset().top - 35
                }, 'slow');
            } else {
                $('#generalSettings').slideUp();
            }
        })

        //organizer
        $('#organizerParts, #titleOrganizer').on('click', function (e) {
            e.preventDefault();
            if ($('#organizer').css('display') == 'none') {
                $('#organizer').slideDown();
                $('html, body').animate({
                    scrollTop: $('#titleOrganizer').offset().top - 35
                }, 'slow');
            } else {
                $('#organizer').slideUp();
            }
        })

        //landing page
        $('#landingPagePart, #titleLandingpage').on('click', function (e) {
            e.preventDefault();
            if ($('#landingpage').css('display') == 'none') {
                $('#landingpage').slideDown();
                $('html, body').animate({
                    scrollTop: $('#titleLandingpage').offset().top - 35
                }, 'slow');
            } else {
                $('#landingpage').slideUp();
            }
        })

        //context
        $('#contextPart, #titleContext').on('click', function (e) {
            e.preventDefault();
            if ($('#context').css('display') == 'none') {
                $('#context').slideDown();
                $('html, body').animate({
                    scrollTop: $('#titleContext').offset().top - 35
                }, 'slow');
            } else {
                $('#context').slideUp();
            }
        })

        //timeline
        $('#timelinePart, #titleTimeline').on('click', function (e) {
            e.preventDefault();
            if ($('#timeline').css('display') == 'none') {
                $('#timeline').slideDown();
                $('html, body').animate({
                    scrollTop: $('#titleTimeline').offset().top - 35
                }, 'slow');
            } else {
                $('#timeline').slideUp();
            }
        })

        //partners
        $('#partnersPart, #titlePartners').on('click', function (e) {
            e.preventDefault();
            if ($('#partners').css('display') == 'none') {
                $('#partners').slideDown();
                $('html, body').animate({
                    scrollTop: $('#titlePartners').offset().top - 35
                }, 'slow');
            } else {
                $('#partners').slideUp();
            }
        })
        //organizers
        $('#organizersPart, #titleorganizers').on('click', function (e) {
            e.preventDefault();
            if ($('#organizers').css('display') == 'none') {
                $('#organizers').slideDown();
                $('html, body').animate({
                    scrollTop: $('#titleorganizers').offset().top - 35
                }, 'slow');
            } else {
                $('#organizers').slideUp();
            }
        })
        //contacts
        $('#contactsPart, #titleContacts').on('click', function (e) {
            e.preventDefault();
            if ($('#contacts').css('display') == 'none') {
                $('#contacts').slideDown();
                $('html, body').animate({
                    scrollTop: $('#titleContacts').offset().top - 35
                }, 'slow');
            } else {
                $('#contacts').slideUp();
            }
        })

        //contacts
        $('#stagePart, #titleStage').on('click', function (e) {
            e.preventDefault();
            if ($('#stage').css('display') == 'none') {
                $('#stage').slideDown();
                $('html, body').animate({
                    scrollTop: $('#titleStage').offset().top - 35
                }, 'slow');
            } else {
                $('#stage').slideUp();
            }
        })
    }

    $(document).ready(function () {
        updateSiteStage();
        loadTinyMce();
        UpdateGeneralSettings();
        updateOrganizerInformations();
        updateLandingPage();
        updateContext();
        // addRowTimeline();
        createTimelineEvent();
        updateTimelineEvent();
        deleteTimelineEvent();
        updateBackgroundTimeline();
        addRowSupportingPartners();
        createPartner();
        updatePartner();
        deletePartner();
        addRowContacts();
        createContact();
        updateContact();
        deleteContact();
        updateBackgroundContact();
        switchPart();
    });


    /*--------------------------------------------------------------*/
    /*-------------------- JOHN PLAYGROUND ------------------------*/

    /*------------------------------------------------------------*/

    function snack(message) {
        var element = $('#snackbar');
        element.text(message);
        element.addClass('show');
        setTimeout(function () {
            element.removeClass('show')
        }, 2500);
    }

    function getAJXObject(data) {
        return {
            url: ajaxurl,
            method: "POST",
            dataType: 'json',
            data: data
        }
    }

    $('#primaryColorTextHackaton').on('change', function () {

        var newColor = this.value;
        var obj = getAJXObject({
            action: 'primaryColorChange',
            color: newColor
        });

        $.ajax(obj)
            .done(function () {
                snack('Primary color change saved');
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    });

    $('#secondaryColorTextHackaton').on('change', function () {
        var newColor = this.value;
        var obj = getAJXObject({
            action: 'secondaryColorChange',
            color: newColor
        });

        $.ajax(obj)
            .done(function () {
                snack('Secondary color change saved');
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    });

    $('[name="primaryFontTextHackaton"]').on('change', function (test, test2) {
        var newFont = this.value;
        var obj = getAJXObject({
            action: 'primaryFontChange',
            font: newFont
        });

        $.ajax(obj)
            .done(function () {
                snack('Primary font change saved');
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    });

    $('[name="secondaryFontTextHackaton"]').on('change', function () {
        var newFont = this.value;
        var obj = getAJXObject({
            action: 'secondaryFontChange',
            font: newFont
        });

        $.ajax(obj)
            .done(function () {
                snack('Secondary font change saved');
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    });

    $('#primaryBackgroundColorTextHackaton').on('change', function () {
        var newColor = this.value;
        var obj = getAJXObject({
            action: 'primaryBackgroundColorChange',
            color: newColor
        });

        $.ajax(obj)
            .done(function () {
                snack('Primary background color change saved');
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    });

    $('#secondaryBackgroundColorTextHackaton').on('change', function () {
        var newColor = this.value;
        var obj = getAJXObject({
            action: 'secondaryBackgroundColorChange',
            color: newColor
        });

        $.ajax(obj)
            .done(function () {
                snack('Secondary background color change saved');
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    });

    $('#backgroundImageSettings').on('change', function () {
        var file = this.files[0];
        var source = new FormData();
        source.append('file', file);
        source.append('action', 'backgroundImageChange');

        var obj = {
            url: ajaxurl,
            method: "POST",
            dataType: 'json',
            data: source,
            contentType: false,
            processData: false,
        };


        $.ajax(obj)
            .done(function (response) {
                snack('Background image change saved');
                $('#backgroundImageSettingsHackaton').attr('src', response);
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    });

    $('#iconSettings').on('change', function () {
        var file = this.files[0];
        var source = new FormData();
        source.append('file', file);
        source.append('action', 'iconSettingsChange');

        var obj = {
            url: ajaxurl,
            method: "POST",
            dataType: 'json',
            data: source,
            contentType: false,
            processData: false,
        };


        $.ajax(obj)
            .done(function (response) {
                snack('icon settings change saved');
                $('#iconSettingsHackaton').attr('src', response);
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    });

    $('#imageMenuSettings').on('change', function () {
        var file = this.files[0];
        var source = new FormData();
        source.append('file', file);
        source.append('action', 'menuBgChange');

        var obj = {
            url: ajaxurl,
            method: "POST",
            dataType: 'json',
            data: source,
            contentType: false,
            processData: false,
        };


        $.ajax(obj)
            .done(function (response) {
                snack('menu background settings change saved');
                $('#imageMenuSettingsHackaton').attr('src', response);
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    });

    $('#backgroundPresentationHackaton').on('change', function () {
        var file = this.files[0];
        var source = new FormData();
        source.append('file', file);
        source.append('action', 'homeBgChange');

        var obj = {
            url: ajaxurl,
            method: "POST",
            dataType: 'json',
            data: source,
            contentType: false,
            processData: false,
        };


        $.ajax(obj)
            .done(function (response) {
                snack('menu background settings change saved');
                $('#imgBackgroundPresentationHackaton').attr('src', response);
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    });

    $('#emailOrganizerHackaton').on('focusout', function () {
        var newEmail = this.value;
        var obj = getAJXObject({
            action: 'emailOrganizerChange',
            email: newEmail
        });

        $.ajax(obj)
            .done(function (response) {
                if (response === true) {
                    snack('Organizer\'s email change saved');
                }
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    });

    $('#OrganizerHackaton').on('focusout', function () {
        var organizer = this.value;
        var obj = getAJXObject({
            action: 'OrganizerChange',
            email: organizer
        });

        $.ajax(obj)
            .done(function (response) {
                if (response === true) {
                    snack('Organizer\'s change saved');
                }
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    });

    $('#addressOrganizerHackaton').on('focusout', function () {
        var newAddress = this.value;
        var obj = getAJXObject({
            action: 'addressOrganizerChange',
            address: newAddress
        });

        $.ajax(obj)
            .done(function (response) {
                if (response === true) {
                    snack('Organizer\'s address change saved');
                }
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    });

    $('#facebookOrganizerHackaton').on('focusout', function () {
        var newAddress = this.value;
        var obj = getAJXObject({
            action: 'facebookOrganizerChange',
            address: newAddress
        });

        $.ajax(obj)
            .done(function (response) {
                if (response === true) {
                    snack('Organizer\'s facebook address change saved');
                }
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    });

    $('#twitterOrganizerHackaton').on('focusout', function () {
        var newAddress = this.value;
        var obj = getAJXObject({
            action: 'twitterOrganizerChange',
            address: newAddress
        });

        $.ajax(obj)
            .done(function (response) {
                if (response === true) {
                    snack('Organizer\'s twitter address change saved');
                }
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    });

    $('#linkdedinOrganizerHackaton').on('focusout', function () {
        var newAddress = this.value;
        var obj = getAJXObject({
            action: 'linkedinOrganizerChange',
            address: newAddress
        });

        $.ajax(obj)
            .done(function (response) {
                if (response === true) {
                    snack('Organizer\'s linkedin address change saved');
                }
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    });

    $('#removeContestBg').on('click', function () {
        var obj = getAJXObject({
            action: 'removeContestBg',
        });

        $.ajax(obj)
            .done(function () {
                snack('Background image for contest removed');
                $('#removeContestBg').hide();
                $('#imgBackgroundContextHackaton').attr('src', '');
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    });

    $('#backgroundContextHackaton').on('change', function () {
        changeBgContest(this);
    });

    function changeBgContest(elt) {
        var file = elt.files[0];
        var source = new FormData();
        source.append('file', file);
        source.append('action', 'contestBgChange');

        var obj = {
            url: ajaxurl,
            method: "POST",
            dataType: 'json',
            data: source,
            contentType: false,
            processData: false,
        };


        $.ajax(obj)
            .done(function (response) {
                snack('contest background change saved');
                $('#imgBackgroundContextHackaton').attr('src', response);
                $('#removeContestBg').show();
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    }

    $('.updateTimelineBtn').on('click', function () {
        updateTimelineItem(this);
    });

    function updateTimelineItem(elt) {
        var parent = $(elt).parent().parent();
        var id = $(elt).attr('timeline-id');
        var label = parent.find('.timelineLabelHackaton')[0].value;
        var order = parent.find('.timelineDateHackaton')[0].value;
        // console.log(timelineId);
        // console.log(parent.find('.timelineLabelHackaton')[0].value);
        // console.log(parent.find('.timelineDateHackaton')[0].value);
        var obj = getAJXObject({
            action: 'updateTimelineItem',
            id: id,
            label: label,
            order: order
        });

        $.ajax(obj)
            .done(function (response) {
                if (response) {
                    snack('Timeline item updated');
                } else {
                    snack('There was an error');
                }
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    }

    $('.deleteTimelineBtn').on('click', function () {
        if ($('#timeline').find('tr').length > 4) {
            deleteTimelineItem(this);
        }
    });

    function deleteTimelineItem(elt) {

        var id = $(elt).attr('timeline-id');
        var parent = $(elt).parent().parent();
        var obj = getAJXObject({
            action: 'deleteTimelineItem',
            id: id
        });

        $.ajax(obj)
            .done(function (response) {
                if (response) {
                    snack('Timeline item deleted');

                    parent.remove();
                } else {
                    snack('There was an error');
                }
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });

    }

    $('#addRowTimeline').on('click', function () {
        var countRow = $('#timeline').find('tr').length;
        if (countRow < 7) {
            if ($('.updateHackaton#createTimelineBtn').length < 1) {
                var row = '<tr>';
                row += '<td><input type="text" class="updateHackaton timelineLabelHackaton" value="" placeholder="Please enter a label"></td>';
                row += '<td><input type="number" min="1" max="' + (countRow) + '" class="updateHackaton timelineDateHackaton" value="' + (countRow) + '"></td>';
                row += '<td>' +
                    '<input type="button" style="display:none" class="btn background-tech-color updateTimelineRow updateHackaton mr-3 updateTimelineBtn" value="Update">' +
                    '<button class="btn background-tech-color updateHackaton updateTimelineRow mr-3" id="createTimelineBtn">Create</button>' +
                    '</td>';
                row += '<td><input type="button" style="display:none" class="btn background-tech-color updateTimelineRow updateHackaton mr-3 deleteTimelineBtn" value="Delete"></td>';
                row += '</tr>';

                $('#tbodyTimelinePluginTheme').append(row);

                $('#createTimelineBtn').unbind('click').bind('click', function () {
                    createTimeline(this);
                });
                $('.deleteTimelineBtn').unbind('click').bind('click', function () {
                    if ($('#timeline').find('tr').length > 4) {
                        deleteTimelineItem(this);
                    }
                });
                $('.updateTimelineBtn').unbind('click').bind('click', function () {
                    updateTimelineItem(this);
                });
            }
        }
    });

    function createTimeline(elt) {
        var parent = $(elt).parent().parent();
        var label = parent.find('.timelineLabelHackaton')[0].value;
        var order = parent.find('.timelineDateHackaton')[0].value;

        if (label === '') {
            var element = parent.find('.timelineLabelHackaton')[0];
            $(element).addClass('input-error');
            $(element).focus();
        } else {
            var obj = getAJXObject({
                action: 'createTimelineItem',
                label: label,
                order: order
            });

            $.ajax(obj)
                .done(function (response) {
                    if (!response) {
                        snack('There was an error');
                    } else {
                        var id = response;
                        var elements = parent.find('.timelineLabelHackaton,.timelineDateHackaton, .updateTimelineBtn, .deleteTimelineBtn');
                        $.each(elements, function (index, el) {
                            $(el).attr('timeline-id', id);
                        });
                        $('#createTimelineBtn').remove();
                        var buttons = parent.find('.updateTimelineBtn,.deleteTimelineBtn');
                        $.each(buttons, function (index, button) {
                            $(button).show();
                        });
                        snack('Timeline item saved');
                    }
                    $(parent.find('.timelineLabelHackaton')[0]).removeClass('input-error');
                })
                .fail(function (error) {
                    snack('There was an error');
                    console.log(error);
                });
        }

    }


    $('#removeTimelineBg').on('click', function () {
        var obj = getAJXObject({
            action: 'removeTimelineBg',
        });

        $.ajax(obj)
            .done(function () {
                snack('Background image for contest removed');
                $('#removeTimelineBg').hide();
                $('#imgBackgroundTimelineHackaton').attr('src', '');
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    });

    $('#backgroundTimelineHackaton').on('change', function () {
        changeBgTimeline(this);
    });

    function changeBgTimeline(elt) {
        var file = elt.files[0];
        var source = new FormData();
        source.append('file', file);
        source.append('action', 'timelineBgChange');

        var obj = {
            url: ajaxurl,
            method: "POST",
            dataType: 'json',
            data: source,
            contentType: false,
            processData: false,
        };


        $.ajax(obj)
            .done(function (response) {
                snack('timeline background change saved');
                $('#imgBackgroundTimelineHackaton').attr('src', response);
                $('#removeTimelineBg').show();
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    }

    $('.logoPartnerInput').on('change', function (event) {
        var tempPath = URL.createObjectURL(event.target.files[0]);
        $(this).parent().parent().find('.imgPartnersNeosPlugin').attr('src', tempPath);
    });

    $('.updateSupportingPartners').on('click', function () {
        updateSP(this);
    });

    function updateSP(elt) {
        var parent = $(elt).parent().parent();
        var label = parent.find('.tooltipLogopartnersHackaton')[0].value;
        const inHeader = parent.find('[name="headerPartner"]:checked')[0].value;
        const order = parent.find('.orderLogopartnersHackaton')[0].value;
        const logo = parent.find('.logoPartnerInput')[0].files[0];
        const id = $(elt).attr('logopartner-id');

        var source = new FormData();
        if (logo !== undefined) {
            source.append('file', logo);
        }
        source.append('action', 'updateSupportingPartner');
        source.append('label', label);
        source.append('inHeader', inHeader);
        source.append('order', order);
        source.append('id', id);

        var obj = {
            url: ajaxurl,
            method: "POST",
            dataType: 'json',
            data: source,
            contentType: false,
            processData: false,
        };

        $.ajax(obj)
            .done(function () {
                snack('timeline background change saved');
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    }

    $('.deletePartnersBtn').on('click', function () {
        deleteSP(this);
    });

    function deleteSP(elt) {
        var id = $(elt).attr('logopartner-id');

        var parent = $(elt).parent().parent();
        var obj = getAJXObject({
            action: 'deleteSupportingPartners',
            id: id
        });

        $.ajax(obj)
            .done(function (response) {
                if (response) {
                    snack('Supporting Partners deleted');
                    parent.remove();
                } else {
                    snack('There was an error');
                }
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    }

    $('#addRowSupportingPartners').on('click', function () {
        if ($('.createPartnerBtn').length < 1) {
            var max = $('#tbodyPartnersPluginTheme').find('tr').length + 1;
            var row = '<form name="formCreatePartners" id="formCreatePartners" method="post">';
            row += '<p>New partner :</p>';
            row += '<table class="table table-hover">';
            row += '<thead>';
            row += '<tr>';
            row += '<th scope="col">Name</th>';
            row += '<th scope="col">In Header</th>';
            row += '<th scope="col">Order (Define in which position the logo must appear</th>';
            row += '<th scope="col">Logo</th>';
            row += '<th scope="col">Update</th>';
            row += '<th scope="col">Delete</th>';
            row += '</tr>';
            row += '</thead>';
            row += '<tbody">';
            row += '<tr>';
            row += '<td><input type="text" class="updateHackaton" id="addTooltipLogopartnersHackaton" name="tooltipPartner" placeholder="Name"></td>';
            row += '<td class="text-center"><input type="radio" class="updateHackaton" id="addHeaderLogopartnersHackaton" name="headerPartner" value="1" checked>Yes';
            row += '<input type="radio" class="updateHackaton" id="addHeaderLogopartnersHackaton" name="headerPartner" value="0">No</td>';
            row += '<td><input type="number" min="1" max="' + max + '" class="updateHackaton" id="addOrderLogopartnersHackaton" name="orderPartner"></td>';
            row += '<td><input type="file" accept="jpg, png, jpeg" class="updateHackaton" id="addImgPartnersHackaton" name="addlogoPartner"></td>';
            row += '<td><input type="button" class="btn background-tech-color updateHackaton mr-3" id="createPartnerBtn" value="Create"></td>';
            row += '<td></td>';
            row += '</tr>';
            row += '</tbody>';
            row += '</table>';
            row += '</form>';
            $('#current-partners').append(row);

            $('#createPartnerBtn').on('click', function () {
                createPartnerRow(this);
            });
        }
    });

    function createPartnerRow(elt) {


        var parent = $(elt).parent().parent();
        var name = parent.find('#addTooltipLogopartnersHackaton')[0].value;
        var header = parent.find('[name="headerPartner"]:checked')[0].value;
        var order = parent.find('#addOrderLogopartnersHackaton')[0].value;
        var file = parent.find('#addImgPartnersHackaton')[0].files[0];

        var source = new FormData();
        source.append('action', 'CreatePartnerSupport');
        source.append('tooltip', name);
        source.append('file', file);
        source.append('order', order);
        source.append('header', header);

        var obj = {
            url: ajaxurl,
            method: "POST",
            dataType: 'json',
            data: source,
            contentType: false,
            processData: false,
        };

        $.ajax(obj)
            .done(function (response) {
                snack('supporting partners saved');
                var id = response.id;
                var filepath = response.path;
                var row = '<tr>' +
                    '<form name="formUpdatePartners" logopartner-id="' + id + '" class="formUpdatePartners" method="post">' +
                    '<td><input logopartner-id="' + id + '"  type="text" class="updateHackaton input-plugin tooltipLogopartnersHackaton" id="tooltipLogopartnersHackaton" name="tooltipPartner" value="' + name + '"></td>' +
                    '<td class="text-center">';

                if (header == 0) {
                    row += '<input logopartner-id="' + id + '"  type="radio" class="updateHackaton" id="headerLogopartnersHackaton" name="headerPartner" value="1">Yes&nbsp;&nbsp;&nbsp;&nbsp;' +
                        '<input logopartner-id="' + id + '"  type="radio" class="updateHackaton" id="headerLogopartnersHackaton" checked="checked" name="headerPartner" value="0">No';
                } else if (header == 1) {
                    row += '<input logopartner-id="' + id + '"  type="radio" class="updateHackaton" id="headerLogopartnersHackaton" checked="checked" name="headerPartner" value="1">Yes&nbsp;&nbsp;&nbsp;&nbsp;' +
                        '<input logopartner-id="' + id + '"  type="radio" class="updateHackaton" id="headerLogopartnersHackaton"  name="headerPartner" value="0">No';
                }

                row += '</td>' +
                    '<td><input logopartner-id="' + id + '"  type="number" min="1" class="updateHackaton orderLogopartnersHackaton" id="orderLogopartnersHackaton" name="orderPartner" value="' + order + '"></td>' +
                    '<td>' +
                    '<img src="' + filepath + '" class="updateHackaton imgPartnersNeosPlugin" id="imgLogoPartnersHackaton"/>' +
                    '<br/>' +
                    '<input logopartner-id="' + id + '" type="file" accept="jpg, png, jpeg" class="updateHackaton logoPartnerInput" id="imgPartnersHackaton" name="logoPartner">' +
                    '</td>' +
                    '<td><input type="button" class="btn background-tech-color updateHackaton updatePartnersBtn mr-3 updateSupportingPartners" logopartner-id="' + id + '" value="Update"></td>' +
                    '<td><input type="button" class="btn background-tech-color updateHackaton mr-3 deletePartnersBtn" logopartner-id="' + id + '" value="Delete"></td>' +
                    '</form>' +
                    '</tr>';

                $('#tbodyPartnersPluginTheme').append(row);

                $('.deletePartnersBtn').unbind('click').bind('click', function () {
                    deleteSP(this);
                });

                $('.updateSupportingPartners').unbind('click').bind('click', function () {
                    updateSP(this);
                });

                $('.logoPartnerInput').unbind('click').bind('change', function (event) {
                    var tempPath = URL.createObjectURL(event.target.files[0]);
                    $(this).parent().parent().find('.imgPartnersNeosPlugin').attr('src', tempPath);
                });

                parent.remove();
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });

    }
    //ORGANIZERS
    $('.logoOrganizerInput').on('change', function (event) {
        var tempPath = URL.createObjectURL(event.target.files[0]);
        $(this).parent().parent().find('.imgOrganizersNeosPlugin').attr('src', tempPath);
    });

    $('.updateSupportingOrganizers').on('click', function () {
        updateOL(this);
    });

    function updateOL(elt) {
        var parent = $(elt).parent().parent();
        var label = parent.find('.tooltipLogoorganizersHackaton')[0].value;
        const order = parent.find('.orderLogoorganizersHackaton')[0].value;
        const logo = parent.find('.logoOrganizerInput')[0].files[0];
        const id = $(elt).attr('logoorganizer-id');

        var source = new FormData();
        if (logo !== undefined) {
            source.append('file', logo);
        }
        source.append('action', 'updateSupportingOrganizer');
        source.append('label', label);
        source.append('order', order);
        source.append('id', id);

        var obj = {
            url: ajaxurl,
            method: "POST",
            dataType: 'json',
            data: source,
            contentType: false,
            processData: false,
        };

        $.ajax(obj)
            .done(function () {
                snack('organizer updated');
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    }

    $('.deleteOrganizersBtn').on('click', function () {
        deleteOL(this);
    });

    function deleteOL(elt) {
        var id = $(elt).attr('logoorganizer-id');

        var parent = $(elt).parent().parent();
        var obj = getAJXObject({
            action: 'deleteSupportingOrganizers',
            id: id
        });

        $.ajax(obj)
            .done(function (response) {
                if (response) {
                    snack('Supporting Organizers deleted');
                    parent.remove();
                } else {
                    snack('There was an error');
                }
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    }

    $('#addRowSupportingOrganizers').on('click', function () {
        if ($('.createOrganizerBtn').length < 1) {
            var max = $('#tbodyOrganizersPluginTheme').find('tr').length + 1;
            var row = '<form name="formCreateOrganizers" id="formCreateOrganizers" method="post">';
            row += '<p>New organizer :</p>';
            row += '<table class="table table-hover">';
            row += '<thead>';
            row += '<tr>';
            row += '<th scope="col">Name</th>';
            row += '<th scope="col">In Header</th>';
            row += '<th scope="col">Order (Define in which position the logo must appear</th>';
            row += '<th scope="col">Logo</th>';
            row += '<th scope="col">Update</th>';
            row += '<th scope="col">Delete</th>';
            row += '</tr>';
            row += '</thead>';
            row += '<tbody">';
            row += '<tr>';
            row += '<td><input type="text" class="updateHackaton" id="addTooltipLogoorganizersHackaton" name="tooltipOrganizer" placeholder="Name"></td>';
            row += '<td class="text-center"><input type="radio" class="updateHackaton" id="addHeaderLogoorganizersHackaton" name="headerOrganizer" value="1" checked>Yes';
            row += '<input type="radio" class="updateHackaton" id="addHeaderLogoorganizersHackaton" name="headerOrganizer" value="0">No</td>';
            row += '<td><input type="number" min="1" max="' + max + '" class="updateHackaton" id="addOrderLogoorganizersHackaton" name="orderOrganizer"></td>';
            row += '<td><input type="file" accept="jpg, png, jpeg" class="updateHackaton" id="addImgOrganizersHackaton" name="addlogoOrganizer"></td>';
            row += '<td><input type="button" class="btn background-tech-color updateHackaton mr-3" id="createOrganizerBtn" value="Create"></td>';
            row += '<td></td>';
            row += '</tr>';
            row += '</tbody>';
            row += '</table>';
            row += '</form>';
            $('#current-organizers').append(row);

            $('#createOrganizerBtn').on('click', function () {
                createOrganizerRow(this);
            });
        }
    });

    function createOrganizerRow(elt) {


        var parent = $(elt).parent().parent();
        var name = parent.find('#addTooltipLogoorganizersHackaton')[0].value;
        var header = parent.find('[name="headerOrganizer"]:checked')[0].value;
        var order = parent.find('#addOrderLogoorganizersHackaton')[0].value;
        var file = parent.find('#addImgOrganizersHackaton')[0].files[0];

        var source = new FormData();
        source.append('action', 'CreateOrganizerSupport');
        source.append('tooltip', name);
        source.append('file', file);
        source.append('order', order);
        source.append('header', header);

        var obj = {
            url: ajaxurl,
            method: "POST",
            dataType: 'json',
            data: source,
            contentType: false,
            processData: false,
        };

        $.ajax(obj)
            .done(function (response) {
                snack('supporting organizers saved');
                var id = response.id;
                var filepath = response.path;
                var row = '<tr>' +
                    '<form name="formUpdateOrganizers" logoorganizer-id="' + id + '" class="formUpdateOrganizers" method="post">' +
                    '<td><input logoorganizer-id="' + id + '"  type="text" class="updateHackaton input-plugin tooltipLogoorganizersHackaton" id="tooltipLogoorganizersHackaton" name="tooltipOrganizer" value="' + name + '"></td>' +
                    '<td class="text-center">';

                if (header == 0) {
                    row += '<input logoorganizer-id="' + id + '"  type="radio" class="updateHackaton" id="headerLogoorganizersHackaton" name="headerOrganizer" value="1">Yes&nbsp;&nbsp;&nbsp;&nbsp;' +
                        '<input logoorganizer-id="' + id + '"  type="radio" class="updateHackaton" id="headerLogoorganizersHackaton" checked="checked" name="headerOrganizer" value="0">No';
                } else if (header == 1) {
                    row += '<input logoorganizer-id="' + id + '"  type="radio" class="updateHackaton" id="headerLogoorganizersHackaton" checked="checked" name="headerOrganizer" value="1">Yes&nbsp;&nbsp;&nbsp;&nbsp;' +
                        '<input logoorganizer-id="' + id + '"  type="radio" class="updateHackaton" id="headerLogoorganizersHackaton"  name="headerOrganizer" value="0">No';
                }

                row += '</td>' +
                    '<td><input logoorganizer-id="' + id + '"  type="number" min="1" class="updateHackaton orderLogoorganizersHackaton" id="orderLogoorganizersHackaton" name="orderOrganizer" value="' + order + '"></td>' +
                    '<td>' +
                    '<img src="' + filepath + '" class="updateHackaton imgOrganizersNeosPlugin" id="imgLogoOrganizersHackaton"/>' +
                    '<br/>' +
                    '<input logoorganizer-id="' + id + '" type="file" accept="jpg, png, jpeg" class="updateHackaton logoOrganizerInput" id="imgOrganizersHackaton" name="logoOrganizer">' +
                    '</td>' +
                    '<td><input type="button" class="btn background-tech-color updateHackaton updateOrganizersBtn mr-3 updateSupportingOrganizers" logoorganizer-id="' + id + '" value="Update"></td>' +
                    '<td><input type="button" class="btn background-tech-color updateHackaton mr-3 deleteOrganizersBtn" logoorganizer-id="' + id + '" value="Delete"></td>' +
                    '</form>' +
                    '</tr>';

                $('#tbodyOrganizersPluginTheme').append(row);

                $('.deleteOrganizersBtn').unbind('click').bind('click', function () {
                    deletOL(this);
                });

                $('.updateSupportingOrganizers').unbind('click').bind('click', function () {
                    updateOL(this);
                });

                $('.logoOrganizerInput').unbind('click').bind('change', function (event) {
                    var tempPath = URL.createObjectURL(event.target.files[0]);
                    $(this).parent().parent().find('.imgOrganizersNeosPlugin').attr('src', tempPath);
                });

                parent.remove();
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });

    }

    $('.imgContactsHackaton').on('change', function (event) {
        var tempPath = URL.createObjectURL(event.target.files[0]);
        $(this).parent().parent().find('.imgContactsNeosPlugin').attr('src', tempPath);
    });


    $('.updateContactsBtn').on('click', function () {
        updateContactPlugin(this);
    });

    $('.deleteContactsBtn').on('click', function () {
        deleteContactPlugin(this);
    });

    function deleteContactPlugin(elt) {
        var id = $(elt).attr('contact-id');

        var parent = $(elt).parent().parent();
        var obj = getAJXObject({
            action: 'deleteContactElement',
            id: id
        });

        $.ajax(obj)
            .done(function (response) {
                if (response) {
                    snack('Contact deleted');
                    parent.remove();
                } else {
                    snack('There was an error');
                }
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    }

    function updateContactPlugin(element) {
        var id = $(element).attr('contact-id');
        var parent = $(element).parent().parent();
        var name = parent.find('.nameContactHackaton')[0].value;
        var company = parent.find('.companyContactHackaton')[0].value;
        var order = parent.find('.orderContactHackaton')[0].value;
        var file = parent.find('.imgContactsHackaton')[0].files[0];


        var source = new FormData();
        if (file !== undefined) {
            source.append('file', file);
        }
        source.append('action', 'updateContactPlugin');
        source.append('name', name);
        source.append('company', company);
        source.append('order', order);
        source.append('id', id);

        var obj = {
            url: ajaxurl,
            method: "POST",
            dataType: 'json',
            data: source,
            contentType: false,
            processData: false,
        };

        $.ajax(obj)
            .done(function () {
                snack('contact change saved');
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    }

    $('#addRowContacts').on('click', function () {
        if ($('.updateHackaton#createContactBtn').length < 1) {
            var max = $('#tbodyContactsPluginTheme').find('tr').length + 1;
            var row = '<form name="formCreateContacts" id="formCreateContacts" method="post">';
            row += '<p>New contact :</p>';
            row += '<table class="table table-hover">';
            row += '<thead>';
            row += '<tr>';
            row += '<th scope="col">Name</th>';
            row += '<th scope="col">Company</th>';
            row += '<th scope="col">Order (Define in which position the contact must appear</th>';
            row += '<th scope="col">Logo</th>';
            row += '<th scope="col">Update</th>';
            row += '<th scope="col">Delete</th>';
            row += '</tr>';
            row += '</thead>';
            row += '<tbody">';
            row += '<tr>';
            row += '<td><input type="text" class="updateHackaton" id="nameContactHackaton" name="addNameContactHackaton"></td>';
            row += '<td class="text-center"><input type="text" class="updateHackaton" id="companyContactHackaton" name="addCompanyContactHackaton"></td>';
            row += '<td><input type="number" min="1" max="' + max + '" class="updateHackaton" id="orderContactHackaton" name="addOrderContactHackaton" value="' + max + '"></td>';
            row += '<td><input type="file" accept="jpg, png, jpeg" class="updateHackaton" id="addImgContactsHackaton" name="addlogoContact"></td>';
            row += '<td><input type="button" class="btn background-tech-color updateHackaton mr-3" id="createContactBtn" value="Create"></td>';
            row += '<td></td>';
            row += '</tr>';
            row += '</tbody>';
            row += '</table>';
            row += '</form>';
            $('#current-contacts').append(row);

            $('#createContactBtn').on('click', function (event) {
                createContactElement(this);
            });
        }
    });

    function createContactElement(elt) {
        var parent = $(elt).parent().parent();
        var name = parent.find('#nameContactHackaton')[0].value;
        var company = parent.find('#companyContactHackaton')[0].value;
        var order = parent.find('#orderContactHackaton')[0].value;
        var file = parent.find('#addImgContactsHackaton')[0].files[0];

        var source = new FormData();
        source.append('action', 'createContactElement');
        source.append('name', name);
        source.append('company', company);
        source.append('order', order);
        source.append('file', file);
        $.ajax({
            url: ajaxurl,
            method: "POST",
            dataType: 'json',
            data: source,
            contentType: false,
            processData: false,
        }).done(function (response) {
            addContactRow(response, name, company, order);
            parent.remove();
            snack('contact saved');
        }).fail(function (error) {
            snack('There was an error');
            console.log(error);
        });

    }

    function addContactRow(obj, name, company, order) {
        var id = obj.id;
        var path = obj.path;

        var row = '<tr>' +
            '<form name="formUpdateContacts" contact-id="' + id + '" class="formUpdateContacts" method="post">' +
            '<td><input contact-id="' + id + '"  type="text" class="updateHackaton nameContactHackaton" id="nameContactHackaton" value="' + name + '" name="nameContact"></td>' +
            '<td class="text-center"><input contact-id="' + id + '"  type="text" class="updateHackaton companyContactHackaton" id="companyContactHackaton" value="' + company + '" name="companyContact"></td>' +
            '<td><input contact-id="' + id + '"  type="number" min="1" class="updateHackaton orderContactHackaton" id="orderContactHackaton" value="' + order + '" name="orderContact"></td>' +
            '<td>' +
            '<img src="' + path + '" class="updateHackaton imgContactsNeosPlugin" id="imgContactsNeosHackaton"/>' +
            '<br/>' +
            '<input contact-id="' + id + '" type="file" accept="jpg, png, jpeg" class="updateHackaton imgContactsHackaton" id="imgContactsHackaton" name="logoContact">' +
            '</td>' +
            '<td><input type="button" class="btn background-tech-color updateHackaton updateContactsBtn mr-3" contact-id="' + id + '" id="updateContactsBtn" value="Update"><input type="hidden" name="id" value="' + id + '"></td>' +
            '<td><input type="button" class="btn background-tech-color updateHackaton mr-3 deleteContactsBtn" contact-id="' + id + '" id="deleteContactsBtn" value="Delete"></td>' +
            '</form>' +
            '</tr>';

        $('#tbodyContactsPluginTheme').append(row);

        $('.imgContactsHackaton').unbind('change').bind('change', function (event) {
            var tempPath = URL.createObjectURL(event.target.files[0]);
            $(this).parent().parent().find('.imgContactsNeosPlugin').attr('src', tempPath);
        });


        $('.updateContactsBtn').unbind('click').bind('click', function () {
            updateContactPlugin(this);
        });

        $('.deleteContactsBtn').unbind('click').bind('click', function () {
            deleteContactPlugin(this);
        });
    }

    $('#updateContactBtn').on('click', function () {
        var form_data = new FormData();
        form_data.append('formData', $("#formUpdateContact").serialize());
        form_data.append('action', 'UpdateBackgroundContact');
        var files = [];
        $('input[name="backgroundContact"]').each(function (key, value) {
            // console.log($('input[name="project_files"]')[key].files[0]);
            form_data.append(0, $('input[name="backgroundContact"]')[key].files[0]);
        });
        var success = true;
        $.ajax({
            url: ajaxurl,
            method: "POST",
            dataType: 'json',
            data: form_data,
            contentType: false,
            processData: false,
        }).done(function (response) {
            if (response.success) {
                snack('Background change for contact saved')
            } else {
                console.log('erreur');
            }
            return false;
        }).fail(function () {
            return false;
        });
    });

    $('#backgroundContactHackaton').on('change', function (event) {
        var tempPath = URL.createObjectURL(event.target.files[0]);
        $('#imgBackgroundContactHackaton').attr('src', tempPath);
    });

    $('#saveTitles').on('click', function(){
        var title = $('.updateHackaton#titleHackaton').html(tinymce.get('titleHackaton').getContent())[0].value;
        var subtitle = $('.updateHackaton#shortTitleHackaton').html(tinymce.get('shortTitleHackaton').getContent())[0].value;

        var obj = getAJXObject({
            action: 'titleAndSubtitleChange',
            title: title,
            subtitle: subtitle
        });

        $.ajax(obj)
            .done(function (response) {
                if (response === true) {
                    snack('Title change saved');
                }
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    });

    $('#saveContestTxt').on('click', function(){
        var newcontest = $('.updateHackaton#contextHackaton').html(tinymce.get('contextHackaton').getContent())[0].value;
        var obj = getAJXObject({
            action: 'contestChange',
            contest: newcontest
        });

        $.ajax(obj)
            .done(function (response) {
                if (response === true) {
                    snack('contest change saved');
                }
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    });

    $('#changeStrictMode').on('click', function(){

        var that = $(this);

        var obj = getAJXObject({
            action: 'changeChallengeStrictMode',
        });

        $.ajax(obj)
            .done(function (response) {
                if (response.change === true) {
                    that.text(response.label);
                }
                snack(response.message);
            })
            .fail(function (error) {
                snack('There was an error');
                console.log(error);
            });
    });

});