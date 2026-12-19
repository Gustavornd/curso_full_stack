let nomeCanal = 'cadeachave';
let upload_id;
let api_key = 'INSIRA SUA CHAVE'

$(document).ready(function(){
    $.get("https://youtube.googleapis.com/youtube/v3/channels",{
        part: 'contentDetails',
        forUsername: nomeCanal,
        key: api_key}, 
        function(data){
            upload_id = data.items[0].contentDetails.relatedPlaylists.uploads;
            pegarVideos(upload_id);
        })

    function pegarVideos(id){
        $.get("https://youtube.googleapis.com/youtube/v3/playlistItems",{
            part: 'snippet',
            maxResults: 10, 
            playlistId: id,
            key: api_key}, 
        function(data){
            let imagem;
            let arquivo;
            let titulo; 
            let publicado;
            let videoId;
            $.each(data.items, function (i, item){
                imagem = item.snippet.thumbnails.medium.url;
                titulo = item.snippet.title;
                publicado = formatarData(item.snippet.publishedAt);
                videoId = item.snippet.resourceId.videoId;
                arquivo = '<li class="principal"><a class="fancybox-media" href="https://www.youtube.com/watch?v='+ videoId +'"><div class="foto"><img src="'+ imagem +'"/><div class="legenda"><h5>'+ titulo +'</h5><p>Data: '+publicado+'</p></div></div></a></li>';
                $('div#janela ul').append(arquivo);
            });
        });
    };

    function formatarData(data){
        return data.substr(8,2) + "/" + data.substr(5,2) + "/" + data.substr(0,4)
    }
});