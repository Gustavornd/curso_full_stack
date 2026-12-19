$(document).ready(function() {
    $.get("", {
            part: '',
            id: '',
            key: 'API_KEY'},
            function(data) {
                console.log(data);
            }
    )
});