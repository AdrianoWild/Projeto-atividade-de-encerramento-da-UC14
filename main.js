function verProduto() 
{

    let produto = document.getElementById("produto").value;

    if (produto === "") 
    {
        alert("Selecione um produto válido");
        return;
    }

    let nome = document.getElementById("nome");
    let descricao = document.getElementById("descricao");
    let preco = document.getElementById("preco");
    let imagem = document.getElementById("imagem");

    switch (produto) 
    {
        case "computador":
            nome.innerText = "Computador";
            descricao.innerText = "Computador completo para uso profissional.";
            preco.innerText = "R$ 3.000,00";
            imagem.src = "computador.png";
            break;

        case "notebook":
            nome.innerText = "Notebook";
            descricao.innerText = "Notebook leve e portátil.";
            preco.innerText = "R$ 2.500,00";
            imagem.src = "notebook.png";
            break;

        case "impressora":
            nome.innerText = "Impressora";
            descricao.innerText = "Impressora multifuncional.";
            preco.innerText = "R$ 350,00";
            imagem.src = "impressora.png";
            break;

        case "mouse":
            nome.innerText = "Mouse";
            descricao.innerText = "Mouse óptico USB.";
            preco.innerText = "R$ 50,00";
            imagem.src = "mouse.png";
            break;

        case "teclado":
            nome.innerText = "Teclado";
            descricao.innerText = "Teclado mecânico.";
            preco.innerText = "R$ 150,00";
            imagem.src = "teclado.png";
            break;

        case "monitor":
            nome.innerText = "Monitor";
            descricao.innerText = "Monitor Full HD 24 polegadas.";
            preco.innerText = "R$ 900,00";
            imagem.src = "monitor.png";
            break;

        case "headset":
            nome.innerText = "Headset";
            descricao.innerText = "Headset gamer com microfone.";
            preco.innerText = "R$ 200,00";
            imagem.src = "headset.png";
            break;

        case "webcam":
            nome.innerText = "Webcam";
            descricao.innerText = "Webcam HD para videochamadas.";
            preco.innerText = "R$ 120,00";
            imagem.src = "webcam.png";
            break;

        default:
            alert("Produto inválido");
    }
}

function limpar() 
{
    document.getElementById("produto").value = "";
    document.getElementById("nome").innerText = "";
    document.getElementById("descricao").innerText = "";
    document.getElementById("preco").innerText = "";
    document.getElementById("imagem").src = "padrao.png";
}