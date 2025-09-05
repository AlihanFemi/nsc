jQuery(function ($) {

    String.prototype.stripSlashes = function(){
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

    //function to create parameters of the site
    function setParametersSite(){
        $(document).on('click','.siteParameters#createSiteParametersBtn',function (e) {
            e.preventDefault();
            $('.createHackaton#titleHackaton').html( tinymce.get('titleHackaton').getContent() );
            var title = $('.createHackaton#titleHackaton').val();

            $('.createHackaton#shortTitleHackaton').html( tinymce.get('shortTitleHackaton').getContent() );
            var shortTitle = $('.createHackaton#shortTitleHackaton').val();

            $('.createHackaton#subTitleHackaton').html( tinymce.get('subTitleHackaton').getContent() );
            var subTitle = $('.createHackaton#subTitleHackaton').val();

            $('.createHackaton#contextHackaton').html( tinymce.get('contextHackaton').getContent() );
            var context = $('.createHackaton#contextHackaton').val();
            if ($.trim(title) != "" && $.trim(shortTitle) != "" && $.trim(subTitle) != "" && $.trim(context) != "") {
                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data:{
                        title: title,
                        shortTitle: shortTitle,
                        subTitle: subTitle,
                        context: context,
                        action: 'CreateSiteParameters'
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




    //function to create parameters of the site
    function updateParametersSite(){
        $(document).on('click','.siteParameters#updateSiteParametersBtn',function (e) {
            e.preventDefault();
            var parametersId = $(this).attr('data-id');
            $('.updateHackaton#titleHackaton').html( tinymce.get('titleHackaton').getContent() );
            var title = $('.updateHackaton#titleHackaton').val();

            $('.updateHackaton#shortTitleHackaton').html( tinymce.get('shortTitleHackaton').getContent() );
            var shortTitle = $('.updateHackaton#shortTitleHackaton').val();

            $('.updateHackaton#subTitleHackaton').html( tinymce.get('subTitleHackaton').getContent() );
            var subTitle = $('.updateHackaton#subTitleHackaton').val();

            $('.updateHackaton#contextHackaton').html( tinymce.get('contextHackaton').getContent() );
            var context = $('.updateHackaton#contextHackaton').val();
            if (parametersId > 0 &&$.trim(title) != "" && $.trim(shortTitle) != "" && $.trim(subTitle) != "" && $.trim(context) != "") {
                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data:{
                        parametersId: parametersId,
                        title: title,
                        shortTitle: shortTitle,
                        subTitle: subTitle,
                        context: context,
                        action: 'UpdateSiteParameters'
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

    //function to update the stage
    function updateSiteStage(){
        $(document).on('click','.siteStage#updateSiteStageBtn',function (e) {
            e.preventDefault();
            $(document).css('cursor', 'wait');
            var stageid = $(this).attr('data-id');
            var stage = $('.siteStage#selectStage').val();
            if (stage > 0) {
                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data:{
                        stageid: stageid,
                        stage: stage,
                        action: 'UpdateSiteStage'
                    },
                }).done(function (response) {
                    if (response.success){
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

    //load tinymce to create stage
    function loadTinyMce(){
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
                {title: 'Headers', items: [
                        {title: 'Header 1', format: 'h1'},
                        {title: 'Header 2', format: 'h2'},
                        {title: 'Header 3', format: 'h3'},
                        {title: 'Header 4', format: 'h4'},
                        {title: 'Header 5', format: 'h5'},
                        {title: 'Header 6', format: 'h6'}
                    ]},
                {title: 'Inline', items: [
                        {title: 'Bold', icon: 'bold', format: 'bold'},
                        {title: 'Italic', icon: 'italic', format: 'italic'},
                        {title: 'Underline', icon: 'underline', format: 'underline'},
                        {title: 'Strikethrough', icon: 'strikethrough', format: 'strikethrough'},
                        {title: 'Superscript', icon: 'superscript', format: 'superscript'},
                        {title: 'Subscript', icon: 'subscript', format: 'subscript'}
                    ]},
                {title: 'Blocks', items: [
                        {title: 'Paragraph', format: 'p'},
                        {title: 'Blockquote', format: 'blockquote'}
                    ]},
                {title: 'Alignment', items: [
                        {title: 'Left', icon: 'alignleft', format: 'alignleft'},
                        {title: 'Center', icon: 'aligncenter', format: 'aligncenter'},
                        {title: 'Right', icon: 'alignright', format: 'alignright'},
                        {title: 'Justify', icon: 'alignjustify', format: 'alignjustify'}
                    ]}
            ]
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
                {title: 'Headers', items: [
                        {title: 'Header 1', format: 'h1'},
                        {title: 'Header 2', format: 'h2'},
                        {title: 'Header 3', format: 'h3'},
                        {title: 'Header 4', format: 'h4'},
                        {title: 'Header 5', format: 'h5'},
                        {title: 'Header 6', format: 'h6'}
                    ]},
                {title: 'Inline', items: [
                        {title: 'Bold', icon: 'bold', format: 'bold'},
                        {title: 'Italic', icon: 'italic', format: 'italic'},
                        {title: 'Underline', icon: 'underline', format: 'underline'},
                        {title: 'Strikethrough', icon: 'strikethrough', format: 'strikethrough'},
                        {title: 'Superscript', icon: 'superscript', format: 'superscript'},
                        {title: 'Subscript', icon: 'subscript', format: 'subscript'}
                    ]},
                {title: 'Blocks', items: [
                        {title: 'Paragraph', format: 'p'},
                        {title: 'Blockquote', format: 'blockquote'}
                    ]},
                {title: 'Alignment', items: [
                        {title: 'Left', icon: 'alignleft', format: 'alignleft'},
                        {title: 'Center', icon: 'aligncenter', format: 'aligncenter'},
                        {title: 'Right', icon: 'alignright', format: 'alignright'},
                        {title: 'Justify', icon: 'alignjustify', format: 'alignjustify'}
                    ]}
            ]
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
                {title: 'Headers', items: [
                        {title: 'Header 1', format: 'h1'},
                        {title: 'Header 2', format: 'h2'},
                        {title: 'Header 3', format: 'h3'},
                        {title: 'Header 4', format: 'h4'},
                        {title: 'Header 5', format: 'h5'},
                        {title: 'Header 6', format: 'h6'}
                    ]},
                {title: 'Inline', items: [
                        {title: 'Bold', icon: 'bold', format: 'bold'},
                        {title: 'Italic', icon: 'italic', format: 'italic'},
                        {title: 'Underline', icon: 'underline', format: 'underline'},
                        {title: 'Strikethrough', icon: 'strikethrough', format: 'strikethrough'},
                        {title: 'Superscript', icon: 'superscript', format: 'superscript'},
                        {title: 'Subscript', icon: 'subscript', format: 'subscript'}
                    ]},
                {title: 'Blocks', items: [
                        {title: 'Paragraph', format: 'p'},
                        {title: 'Blockquote', format: 'blockquote'}
                    ]},
                {title: 'Alignment', items: [
                        {title: 'Left', icon: 'alignleft', format: 'alignleft'},
                        {title: 'Center', icon: 'aligncenter', format: 'aligncenter'},
                        {title: 'Right', icon: 'alignright', format: 'alignright'},
                        {title: 'Justify', icon: 'alignjustify', format: 'alignjustify'}
                    ]}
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
                {title: 'Headers', items: [
                        {title: 'Header 1', format: 'h1'},
                        {title: 'Header 2', format: 'h2'},
                        {title: 'Header 3', format: 'h3'},
                        {title: 'Header 4', format: 'h4'},
                        {title: 'Header 5', format: 'h5'},
                        {title: 'Header 6', format: 'h6'}
                    ]},
                {title: 'Inline', items: [
                        {title: 'Bold', icon: 'bold', format: 'bold'},
                        {title: 'Italic', icon: 'italic', format: 'italic'},
                        {title: 'Underline', icon: 'underline', format: 'underline'},
                        {title: 'Strikethrough', icon: 'strikethrough', format: 'strikethrough'},
                        {title: 'Superscript', icon: 'superscript', format: 'superscript'},
                        {title: 'Subscript', icon: 'subscript', format: 'subscript'}
                    ]},
                {title: 'Blocks', items: [
                        {title: 'Paragraph', format: 'p'},
                        {title: 'Blockquote', format: 'blockquote'}
                    ]},
                {title: 'Alignment', items: [
                        {title: 'Left', icon: 'alignleft', format: 'alignleft'},
                        {title: 'Center', icon: 'aligncenter', format: 'aligncenter'},
                        {title: 'Right', icon: 'alignright', format: 'alignright'},
                        {title: 'Justify', icon: 'alignjustify', format: 'alignjustify'}
                    ]}
            ]
        });
    }

    $(document).ready(function(){
        updateSiteStage();
        loadTinyMce();
        setParametersSite();
        updateParametersSite();
    });
});