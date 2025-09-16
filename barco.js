 // Quando a animação terminar, escondemos o overlay e mostramos o conteúdo
    const barco = document.querySelector('.barco');
    barco.addEventListener('animationend', () => {
      document.getElementById('intro').style.display = 'none';
      document.getElementById('conteudo').style.display = 'block';
      document.body.style.overflow = 'auto'; // Permite rolagem
    });

   

    