function verificar() { 
    var data = new Date()
    var ano = data.getFullYear()
    var fAno = document.getElementById('txtano')
    var res = document.getElementById('res')

    if (fAno.value.length == 0 || Number(fAno.value) > ano) {
        window.alert('[ERRO] Verifique os dados e tente novamente')
    } else {
        // CORREÇÃO: Selecionando os inputs de rádio pelo nome
        var fsex = document.getElementsByName('radsex')
        var idade = ano - Number(fAno.value)
        var genero = ''

        if (fsex[0].checked) {
            genero = 'Homem'
            
        } else if (fsex[1].checked) {
            genero = 'Mulher'
            
        }

        res.style.textAlign = 'center'
        res.innerHTML = `Detectamos ${genero} com ${idade} anos.`
        // res.appendChild(img) // Adiciona a imagem abaixo do texto
    }
}