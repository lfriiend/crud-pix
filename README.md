## Desafio Iskander

(1) [Um novo módulo que vai conter informações bancarias](src/transaction/transaction.module.ts)
(2) [Uma nova entidade que contenha todos os dados bancarios necessários para uma transação](src/transaction/entities/transaction.entity.ts)
(3) [As rotas respectivas para controle, seguindo Restful: GET, PATCH, POST, DELETE](src/transaction/transaction.controller.ts)
(4) [Os dados não podem ser deletados por hard delete e sim soft delete](src/transaction/entities/transaction.entity.ts)

(5) [Um novo arquivo de services que contenham as regras de negócio:](src/transaction/transaction.service.ts)
- Uma taxa deve ser aplicada de R$3,50 + 3,99% a cada transação
- Quero saber o tempo que demorou desde o começo da transação até o final
- Os gets devem trazer os dados sensiveis formatados com asteriscos apos o 3 caractere

- Para iniciar o projeto: docker compose up --build
