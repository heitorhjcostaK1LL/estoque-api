class produtoController {

    static criarProduto(req, res) {
        let produto = req.body

        res.status(201).json({
            "status": "Criado",
            "codigo": 201,
            "mensagem": ` O produto foi criado" Nome: ${req.body.nome}. Valor: ${req.body.valor}`     
        })
    }

    static alterarProduto(req, res) {
        let id = req.params.id
        let produto = req.body
        


        res.status(200).json({
            "status": "Alterado",
            "codigo": 200,
            "mensagem": `O produto ${id} foi alterado! Nome: ${produto.nome}, Valor: ${produto.preco}`

        })
        //res.send(`O produto ${id} foi alterado!`)
    }
}
    

export default produtoController 
    