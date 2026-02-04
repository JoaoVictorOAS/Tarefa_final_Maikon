Sistema de Aluguer de Veículos (Clean Architecture)
Este projeto é uma aplicação de aluguer de carros que demonstra a aplicação de princípios de Arquitetura Limpa (Clean Architecture), Injeção de Dependência e Regras de Negócio de Domínio utilizando React, TypeScript e os princípios de SOLID.

Estrutura do Projeto
O código está dividido em camadas para garantir o desacoplamento:

Domínio (/domain): Contém a RentalEntity, responsável pelas regras de negócio fundamentais, como a validação de duração mínima de 24 horas.

Aplicação (/application): Contém o caso de uso CreateRentalUseCase, que orquestra o fluxo de criação de alugueres, validações e logs.

Infraestrutura (/infra): Implementa a persistência de dados em memória (InMemoryRepositories) e o contentor de injeção de dependência (DiContainer).

Apresentação (/src): Interface de utilizador em React com rastro de execução (logs) em tempo real.

Tecnologias Utilizadas
React com Hooks (useState, useEffect, useCallback, useMemo).

TypeScript para tipagem estática e interfaces.

Tailwind CSS para estilização.

Lucide React para iconografia.

date-fns para manipulação de datas.

Regras de Negócio Implementadas
O sistema aplica as seguintes validações antes de confirmar um aluguer:

Validação de Veículo: Verifica se o carro existe no catálogo.

Disponibilidade do Carro: Um veículo não pode ser alugado se já tiver um aluguer em aberto.

Limite por Utilizador: Cada utilizador só pode ter um aluguer ativo de cada vez.

Duração Mínima: O período de aluguer deve ser de, no mínimo, 24 horas.

Como Executar
Instale as dependências:

Bash
npm install
Inicie a aplicação:

Bash
npm run dev

Padrões de Projeto (Design Patterns)

Singleton: Utilizado no DiContainer para manter a instância única dos repositórios durante a execução.

Repository Pattern: Interface para abstrair a fonte de dados (neste caso, memória RAM).

Dependency Injection: Os repositórios são injetados no caso de uso, facilitando testes e manutenção.