
function clicar(){
    let n1 = document.getElementById('nota1').value;
    let n2 = document.getElementById('nota2').value;
    let resultado = document.getElementById('resultado');
    let h3_resultado = document.getElementById('h3_resultado');
    
    let media = (Number(n1) + Number(n2))/ 2;
    if (media >= 7){
        h3_resultado.innerHTML = 'APROVADO';
        h3_resultado.style.color = "green";
        resultado.innerHTML = `Com uma média de ${media}`;
    }else if(media < 6.9 &&  media > 5){
        h3_resultado.innerHTML = 'RECUPERAÇÃO';
        resultado.innerHTML = `Com uma média de ${media}`;
    }else{
        h3_resultado.innerHTML = 'REPROVADO';
        h3_resultado.style.color = "red";
        resultado.innerHTML = `Com uma média de ${media}`;
    };
};