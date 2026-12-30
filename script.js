function mostrarFoto(){
  const arquivo = document.getElementById('fotoCliente').files[0];
  const preview = document.getElementById('preview');
  if(arquivo){
    preview.src = URL.createObjectURL(arquivo);
    preview.style.display = 'block';
  }
}

async function enviar(){
  const nome = document.getElementById('nome').value || 'Oi';
  const data = document.getElementById('data').value || 'a combinar';
  const hora = document.getElementById('hora').value;
  const obs = document.getElementById('obs').value || '';
  const arquivo = document.getElementById('fotoCliente').files[0];
  const msg = `Oi! Sou ${nome} ♥ Quero fazer trança nagô. Data: ${data} | Horário: ${hora} | Obs: ${obs}`;

  if(arquivo && navigator.canShare && navigator.canShare({files:[arquivo]})){
    try{
      await navigator.share({ files:[arquivo], text: msg });
      return;
    }catch(e){}
  }

  if(arquivo){
    alert('Vou abrir seu WhatsApp, é só você anexar o print lá na conversa ♥');
  }
  window.open('https://wa.me/5511985638818?text=' + encodeURIComponent(msg), '_blank');
}