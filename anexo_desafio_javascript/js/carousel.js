//carousel

//Array storage class
let carouselArr = [];


//class Carousel
class Carousel {
    static _sequence = 0;
    static _size = 0;
    static _interval;

    constructor(imagem, texto, link) {
        this.imagem = imagem;
        this.texto = texto;
        this.link = link;
    }

    static Start(arr){
        if(arr){
            if(arr.length > 0){
                Carousel._sequence = 0;
                Carousel._size = arr.length;
                Carousel.Next(); //start
                Carousel._interval = setInterval(function(){ Carousel.Next(); }, 5000);

                // ==========================================
                // INCREMENTO: Escutador do Botão Próximo
                // ==========================================
                document.getElementById('btn-proximo').addEventListener('click', () => {
                    clearInterval(Carousel._interval); // Para o tempo automático
                    Carousel.Next();                   // Passa a imagem
                    Carousel._interval = setInterval(function(){ Carousel.Next(); }, 5000); // Reinicia o tempo
                });

                // ==========================================
                // INCREMENTO: Escutador do Botão Anterior
                // ==========================================
                document.getElementById('btn-anterior').addEventListener('click', () => {
                    clearInterval(Carousel._interval); // Para o tempo automático
                    Carousel.Voltar();                 // Volta a imagem
                    Carousel._interval = setInterval(function(){ Carousel.Next(); }, 5000); // Reinicia o tempo
                });
            }
            
        } else {
            throw "Method Start need a Array Variable.";
        }
    }

    static Next(){
        let slideAtual = carouselArr[Carousel._sequence];

        let divCarousel = document.getElementById("carousel");
        let divTitle = document.getElementById("carousel-title");

        divCarousel.innerHTML = `<a href="${slideAtual.link}"><img src="${slideAtual.imagem}" alt="Imagem do Carrossel" style="max-width: 100%;"></a>`;
        divTitle.innerHTML = `<h3>${slideAtual.texto}</h3>`;

        Carousel._sequence++;

        if (Carousel._sequence >= Carousel._size) {
            Carousel._sequence = 0;
        }
    }

    // ==========================================
    // INCREMENTO: Método para fazer o Carrossel Voltar
    // ==========================================
    static Voltar() {
        // Recua 2 posições porque o Next() sempre deixa o contador adiantado em +1
        Carousel._sequence -= 2;
        
        // Se o contador ficar negativo, manda para o final do array
        if (Carousel._sequence < 0) {
            Carousel._sequence = Carousel._size + Carousel._sequence;
        }
        
        Carousel.Next();
    }
};