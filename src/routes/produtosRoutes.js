import {Router} from 'express'
const router = Router()

import produtosController from '../controllers/produtosController.js'

router.post('/', produtosController.criarProduto)

router.put ('/:id', produtosController.alterarProduto)


router.delete('/:id',(req,res) => {

    let id = req.params.id
    res.status(200).json({
        "status": "Deletado",
        "codigo": 200,
        "mensagem": `O produto ${id} foi alterado! Nome: ${produto.nome}, Valor: ${produto.preco}`

    })

    
    //res.send(`O produto ${id} foi deletado!`)
})
router.get('/', (req, res) => {
    res.status(200).json({
        "status": "Sucesso",
        "codigo": 200,
        "mensagem": `Lista de produtos`
    })
})

export default router