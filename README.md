# MVP Sprint 3 — Frontend | Controle de insumos e classificação de vinhos

Interface do sistema de controle de insumos para restaurantes, desenvolvido como MVP da Pós-Graduação em Engenharia de Software da PUC-Rio. A Sprint 3 acrescenta uma tela para sugerir a variedade de uva de um vinho por meio de Machine Learning.

## Funcionalidades

- Cadastro e login de usuários.
- Consulta de CEP e preenchimento do endereço.
- Cadastro e listagem de produtos.
- Painel de administração de usuários.
- Classificação de vinhos a partir de nome, país e região de origem.

## Tecnologias

- HTML, CSS e JavaScript.
- Nginx.
- Docker.

O modelo de Machine Learning é executado no [backend](https://github.com/bonilha-rogante/puc_mvp_sprint3_backend), que recebe as informações por uma API REST e retorna a variedade prevista.

## Como executar

1. Inicie o Docker Desktop e siga as instruções do [backend](https://github.com/bonilha-rogante/puc_mvp_sprint3_backend) para iniciar o MySQL, a API principal na porta 5001 e o serviço de CEP na porta 5002.
2. Clone este repositório e execute os comandos abaixo.

```bash
git clone https://github.com/bonilha-rogante/puc_mvp_sprint3_frontend.git
cd puc_mvp_sprint3_frontend

docker build -t app_front .
docker run -d --name app_front --network mvp_network -p 8080:80 app_front
```

Se o container já estiver criado com a versão atual, execute `docker start app_front`.

## Acessar a aplicação

- Sistema: <http://localhost:8080>
- Classificador de vinhos: <http://localhost:8080/wine.html>
- Swagger da API: <http://localhost:5001/openapi>

Na tela de produtos, clique em **Classificar Vinho**. Preencha o nome, país e região (em inglês, seguindo o dataset). A aplicação envia os dados à rota `POST /wine/predict` e exibe a variedade sugerida pelo modelo.

O classificador foi treinado para cinco variedades: Cabernet Sauvignon, Chardonnay, Pinot Noir, Riesling e Sauvignon Blanc. A avaliação final no backend obteve 71,41% de acurácia e 70,73% de F1-score macro.

## Estrutura

- `index.html` — login, cadastro e gerenciamento de produtos.
- `admin.html` — painel de administração de usuários.
- `wine.html` — formulário de classificação de vinhos.
- `scripts/` — JavaScript e chamadas às APIs.
- `styles/` — arquivos CSS.
- `img/` — imagens da interface.
