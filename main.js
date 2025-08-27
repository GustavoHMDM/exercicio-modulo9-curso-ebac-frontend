$(document).ready(function () {
    $('form').on('submit', function(e) {
        e.preventDefault();

        const novaTarefa = $('#nova-tarefa').val();
        $(`<li>${novaTarefa}</li>`).appendTo('ol');
        $('#nova-tarefa').val('');
    });   
    $('ol').on('click', 'li', function() {
        $(this).css('text-decoration', 'line-through');
    });
});